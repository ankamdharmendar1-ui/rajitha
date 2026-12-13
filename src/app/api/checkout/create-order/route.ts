import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  calculateParcelDimensionsCm,
  calculateShippingInr,
  getProductById,
} from "@/lib/catalog";
import { checkPincodeServiceability } from "@/lib/delhivery";
import { saveOrder, type OrderItem, type OrderRecord } from "@/lib/orders";
import { createRazorpayOrder } from "@/lib/razorpay";
import {
  checkRateLimit,
  CreateOrderSchema,
  signOrderToken,
} from "@/lib/security";

export async function POST(req: NextRequest) {
  const rateLimited = checkRateLimit(req, "checkout_create", 20, 60_000);
  if (rateLimited) return rateLimited;

  try {
    const rawBody = await req.json();
    const parsed = CreateOrderSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid checkout details",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { items, customer, paymentMethod } = parsed.data;

    // 1. Resolve products & compute prices strictly on the server
    const orderItems: OrderItem[] = [];
    let subtotalInr = 0;
    let totalWeightGrams = 0;

    for (const item of items) {
      const product = getProductById(item.productId);
      if (!product || !product.inStock) {
        return NextResponse.json(
          { error: `Product "${item.productId}" is unavailable.` },
          { status: 400 }
        );
      }

      orderItems.push({
        productId: product.id,
        sku: product.sku,
        name: product.name,
        priceInr: product.priceInr,
        quantity: item.quantity,
        weightGrams: product.weightGrams,
      });

      subtotalInr += product.priceInr * item.quantity;
      totalWeightGrams += product.weightGrams * item.quantity;
    }

    const dimensionsCm = calculateParcelDimensionsCm(totalWeightGrams);

    // 2. Verify Delhivery One pincode serviceability
    const serviceability = await checkPincodeServiceability(customer.pincode);
    if (!serviceability.serviceable) {
      return NextResponse.json(
        { error: serviceability.message },
        { status: 400 }
      );
    }

    // 3. Server-side shipping & total calculation
    const shippingInr = calculateShippingInr(
      totalWeightGrams,
      subtotalInr,
      paymentMethod
    );
    const totalInr = subtotalInr + shippingInr;
    const orderId = `ORD-${Date.now().toString().slice(-6)}-${crypto
      .randomBytes(2)
      .toString("hex")
      .toUpperCase()}`;

    const now = new Date().toISOString();

    // 4. Create Razorpay Order
    const rzpOrder = await createRazorpayOrder({
      amountInr: totalInr,
      receiptOrderId: orderId,
      customerEmail: customer.email,
    });

    const pendingOrder: OrderRecord = {
      orderId,
      createdAt: now,
      updatedAt: now,
      items: orderItems,
      subtotalInr,
      shippingInr,
      totalInr,
      totalWeightGrams,
      dimensionsCm,
      paymentMethod: "razorpay",
      paymentStatus: "pending",
      integrationMode: rzpOrder.mode,
      razorpayOrderId: rzpOrder.razorpayOrderId,
      customer,
    };

    await saveOrder(pendingOrder);
    const orderToken = signOrderToken(pendingOrder);

    return NextResponse.json({
      orderId,
      paymentMethod: "razorpay",
      razorpayOrderId: rzpOrder.razorpayOrderId,
      amountPaise: rzpOrder.amountPaise,
      currency: rzpOrder.currency,
      keyId: rzpOrder.keyId,
      mode: rzpOrder.mode,
      subtotalInr,
      shippingInr,
      totalInr,
      orderToken,
    });
  } catch (err: unknown) {
    console.error("create-order error:", err);
    const statusCode =
      typeof err === "object" &&
      err !== null &&
      "statusCode" in err &&
      (err as { statusCode?: number }).statusCode === 401
        ? 401
        : 500;
    return NextResponse.json(
      {
        error:
          statusCode === 401
            ? "Razorpay authentication failed. Check API keys."
            : "Unable to initiate checkout. Please try again.",
      },
      { status: statusCode }
    );
  }
}
