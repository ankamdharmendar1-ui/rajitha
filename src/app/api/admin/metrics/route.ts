import { NextRequest, NextResponse } from "next/server";
import { isAuthorizedAdminRequest } from "@/lib/admin-auth";
import { getAnalyticsSnapshot } from "@/lib/analytics";
import { PRODUCTS } from "@/lib/catalog";
import { isRazorpayLiveConfigured } from "@/lib/razorpay";
import { checkRateLimit } from "@/lib/security";

interface RzpOrderEntity {
  id: string;
  amount: number;
  amount_paid: number;
  status: string;
  receipt?: string;
  created_at: number;
  notes?: Record<string, string>;
}

interface RzpPaymentEntity {
  id: string;
  order_id: string;
  amount: number;
  status: string;
  method?: string;
  email?: string;
  contact?: string;
  created_at: number;
}

export async function GET(req: NextRequest) {
  const rateLimited = checkRateLimit(req, "admin_metrics", 20, 60_000);
  if (rateLimited) return rateLimited;

  const keyParam = req.nextUrl.searchParams.get("key");
  const authorized = await isAuthorizedAdminRequest(keyParam);
  if (!authorized) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const analytics = getAnalyticsSnapshot();

  let orders: RzpOrderEntity[] = [];
  let payments: RzpPaymentEntity[] = [];
  let razorpayConnected = false;

  if (isRazorpayLiveConfigured()) {
    try {
      const keyId = process.env.RAZORPAY_KEY_ID!.trim();
      const keySecret = process.env.RAZORPAY_KEY_SECRET!.trim();
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

      const [ordersRes, paymentsRes] = await Promise.all([
        fetch("https://api.razorpay.com/v1/orders?count=100", {
          headers: { Authorization: `Basic ${auth}`, Accept: "application/json" },
          cache: "no-store",
        }),
        fetch("https://api.razorpay.com/v1/payments?count=100", {
          headers: { Authorization: `Basic ${auth}`, Accept: "application/json" },
          cache: "no-store",
        }),
      ]);

      if (ordersRes.ok) {
        const data = (await ordersRes.json()) as { items?: RzpOrderEntity[] };
        orders = data.items ?? [];
        razorpayConnected = true;
      }
      if (paymentsRes.ok) {
        const data = (await paymentsRes.json()) as { items?: RzpPaymentEntity[] };
        payments = data.items ?? [];
      }
    } catch (err) {
      console.error("Admin metrics Razorpay fetch failed:", err);
    }
  }

  const paidOrders = orders.filter((o) => o.status === "paid");
  const totalRevenueInr = Math.round(
    paidOrders.reduce((sum, o) => sum + (o.amount_paid || o.amount) / 100, 0)
  );
  const avgOrderValueInr =
    paidOrders.length > 0 ? Math.round(totalRevenueInr / paidOrders.length) : 0;

  // Delhivery manifested count
  const manifestedCount = paidOrders.filter(
    (o) =>
      o.notes?.fulfilled === "true" &&
      o.notes?.delhiveryWaybill &&
      !o.notes.delhiveryWaybill.startsWith("MANUAL_CHECK")
  ).length;

  // Payment methods breakdown
  const methodCounts: Record<string, number> = {};
  for (const p of payments.filter((x) => x.status === "captured")) {
    const m = (p.method || "upi").toUpperCase();
    methodCounts[m] = (methodCounts[m] ?? 0) + 1;
  }

  // Daily revenue (last 7 days in IST / Asia/Kolkata)
  const dailyMap = new Map<string, { date: string; revenue: number; orders: number }>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      timeZone: "Asia/Kolkata",
    });
    dailyMap.set(key, { date: key, revenue: 0, orders: 0 });
  }
  for (const o of paidOrders) {
    const d = new Date(o.created_at * 1000);
    const key = d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      timeZone: "Asia/Kolkata",
    });
    const entry = dailyMap.get(key);
    if (entry) {
      entry.revenue += Math.round((o.amount_paid || o.amount) / 100);
      entry.orders += 1;
    }
  }

  // Product sales breakdown from Razorpay notes
  const skuSales: Record<string, { name: string; qty: number; revenue: number }> = {};
  for (const o of paidOrders) {
    const compact = o.notes?.itemsCompact || "";
    for (const part of compact.split(",")) {
      const [key, qStr] = part.split(":");
      const product = key
        ? PRODUCTS.find((p) => p.sku === key || p.id === key)
        : undefined;
      const qty = Math.max(1, Number(qStr) || 1);
      if (product) {
        if (!skuSales[product.sku]) {
          skuSales[product.sku] = { name: product.name, qty: 0, revenue: 0 };
        }
        skuSales[product.sku].qty += qty;
        skuSales[product.sku].revenue += product.priceInr * qty;
      }
    }
  }

  const topProducts = Object.values(skuSales)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  // State breakdown
  const stateCounts: Record<string, number> = {};
  for (const o of paidOrders) {
    const st = o.notes?.state?.trim() || "Unknown";
    stateCounts[st] = (stateCounts[st] ?? 0) + 1;
  }

  const recentOrders = orders.slice(0, 25).map((o) => {
    const matchedPayment = payments.find((p) => p.order_id === o.id);
    return {
      orderId: o.notes?.storeOrderId || o.receipt || o.id,
      razorpayOrderId: o.id,
      amountInr: Math.round(o.amount / 100),
      status: o.status,
      createdAt: new Date(o.created_at * 1000).toISOString(),
      customerName: o.notes?.customerName || "Customer",
      customerPhone: o.notes?.customerPhone || matchedPayment?.contact || "—",
      city: o.notes?.city || "—",
      state: o.notes?.state || "—",
      pincode: o.notes?.pincode || "—",
      method: (matchedPayment?.method || "upi").toUpperCase(),
      waybill: o.notes?.delhiveryWaybill || "—",
      fulfilled: o.notes?.fulfilled === "true",
    };
  });

  return NextResponse.json(
    {
      razorpayConnected,
      kpis: {
        totalRevenueInr,
        paidOrdersCount: paidOrders.length,
        totalAttemptsCount: orders.length,
        avgOrderValueInr,
        manifestedCount,
        pageViews: analytics.pageViews,
        totalProductClicks: analytics.totalProductClicks,
        totalClicks: analytics.totalClicks,
        addToCartCount: analytics.addToCartCount,
        buyNowCount: analytics.buyNowCount,
        checkoutStartCount: analytics.checkoutStartCount,
      },
      dailySales: Array.from(dailyMap.values()),
      topProducts,
      methodCounts,
      stateCounts,
      categoryClicks: analytics.categoryClicks,
      productClicks: analytics.productClicks,
      recentEvents: analytics.recentEvents.slice(0, 15),
      recentOrders,
      generatedAt: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, private",
      },
    }
  );
}
