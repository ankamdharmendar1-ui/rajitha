import { NextRequest, NextResponse } from "next/server";
import { calculateParcelDimensionsCm, PRODUCTS } from "@/lib/catalog";
import { createDelhiveryShipment } from "@/lib/delhivery";
import {
  getOrderByRazorpayOrderId,
  saveOrder,
  updateOrder,
  type OrderItem,
  type OrderRecord,
} from "@/lib/orders";
import {
  acquireRazorpayFulfillmentLock,
  fetchRazorpayOrderNotes,
  markRazorpayOrderFulfilled,
} from "@/lib/razorpay";
import { verifyHmacSha256 } from "@/lib/security";
import { sendOrderToGoogleSheet } from "@/lib/sheet-webhook";

async function recoverOrderFromRazorpay(
  razorpayOrderId: string
): Promise<{ order: OrderRecord; alreadyFulfilled: boolean } | null> {
  const notes = await fetchRazorpayOrderNotes(razorpayOrderId);
  if (!notes?.storeOrderId || !notes.customerName || !notes.pincode) {
    return null;
  }

  const orderItems: OrderItem[] = [];
  for (const part of (notes.itemsCompact || "").split(",")) {
    const [key, qtyStr] = part.split(":");
    const product = key
      ? PRODUCTS.find((p) => p.id === key || p.sku === key)
      : undefined;
    const quantity = Math.max(1, Number(qtyStr) || 1);
    if (product) {
      orderItems.push({
        productId: product.id,
        sku: product.sku,
        name: product.name,
        priceInr: product.priceInr,
        quantity,
        weightGrams: product.weightGrams,
      });
    }
  }

  const [subStr, shipStr, totStr, wtStr] = (notes.totals || "").split("|");
  const subtotalInr =
    Number(subStr) ||
    orderItems.reduce((s, i) => s + i.priceInr * i.quantity, 0);
  const shippingInr = Number(shipStr) || 0;
  const totalInr = Number(totStr) || subtotalInr + shippingInr;
  const totalWeightGrams =
    Number(wtStr) ||
    orderItems.reduce((s, i) => s + i.weightGrams * i.quantity, 0) ||
    250;

  const now = new Date().toISOString();
  const recovered: OrderRecord = {
    orderId: notes.storeOrderId,
    createdAt: now,
    updatedAt: now,
    items: orderItems,
    subtotalInr,
    shippingInr,
    totalInr,
    totalWeightGrams,
    dimensionsCm: calculateParcelDimensionsCm(totalWeightGrams),
    paymentMethod: "razorpay",
    paymentStatus: "pending",
    integrationMode: "live",
    razorpayOrderId,
    customer: {
      name: notes.customerName,
      email:
        notes.customerEmail && notes.customerEmail !== "Not provided"
          ? notes.customerEmail
          : "",
      phone: notes.customerPhone || "",
      addressLine1: notes.address1 || "",
      addressLine2: notes.address2 || "",
      city: notes.city || "",
      state: notes.state || "",
      pincode: notes.pincode,
    },
  };

  await saveOrder(recovered);
  return {
    order: recovered,
    alreadyFulfilled: notes.fulfilled === "true",
  };
}

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    return NextResponse.json(
      { error: "Webhook secret not configured." },
      { status: 503 }
    );
  }

  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const rawBody = await req.text();

  if (!verifyHmacSha256(rawBody, signature, webhookSecret)) {
    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 400 }
    );
  }

  try {
    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
          };
        };
        order?: {
          entity?: {
            id?: string;
          };
        };
      };
    };

    const razorpayOrderId =
      event.payload?.payment?.entity?.order_id ||
      event.payload?.order?.entity?.id;
    const razorpayPaymentId = event.payload?.payment?.entity?.id;
    if (!razorpayOrderId) {
      return NextResponse.json({ received: true });
    }

    let order = await getOrderByRazorpayOrderId(razorpayOrderId);
    let alreadyFulfilled = order?.paymentStatus === "paid";
    if (!order) {
      const recoveredResult = await recoverOrderFromRazorpay(razorpayOrderId);
      if (recoveredResult) {
        order = recoveredResult.order;
        alreadyFulfilled = recoveredResult.alreadyFulfilled;
      }
    }
    if (!order) {
      return NextResponse.json({ received: true });
    }

    if (
      (event.event === "payment.captured" || event.event === "order.paid") &&
      !alreadyFulfilled
    ) {
      const lock = await acquireRazorpayFulfillmentLock(razorpayOrderId);
      if (!lock.acquired) {
        return NextResponse.json({ received: true });
      }
      let shipment = order.shipment;
      if (!shipment) {
        try {
          shipment = await createDelhiveryShipment(order);
        } catch (shipErr) {
          const msg =
            shipErr instanceof Error ? shipErr.message : "Delhivery shipment failed";
          console.error("Webhook Delhivery shipment failed:", shipErr);
          shipment = {
            provider: "Delhivery One",
            mode: "live",
            waybill: `MANUAL_CHECK (${msg.slice(0, 60)})`,
            status: "Pending",
            estimatedDelivery: "To be updated",
            originPin: "500092",
            destinationPin: order.customer.pincode,
            trackingUrl: "",
            scans: [],
          };
        }
      }
      const updated = await updateOrder(order.orderId, (current) => ({
        ...current,
        paymentStatus: "paid",
        razorpayPaymentId: razorpayPaymentId ?? current.razorpayPaymentId,
        shipment,
      }));
      if (shipment) {
        try {
          await sendOrderToGoogleSheet(updated ?? order, shipment);
        } catch (sheetErr) {
          console.error("Webhook Google Sheet error:", sheetErr);
        }
        await markRazorpayOrderFulfilled(razorpayOrderId, shipment.waybill);
      }
    } else if (
      event.event === "payment.failed" &&
      order.paymentStatus === "pending"
    ) {
      await updateOrder(order.orderId, (current) => ({
        ...current,
        paymentStatus: "failed",
      }));
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("razorpay webhook error:", err);
    return NextResponse.json(
      { error: "Webhook processing failed." },
      { status: 500 }
    );
  }
}
