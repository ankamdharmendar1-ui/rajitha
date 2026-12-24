import { NextRequest, NextResponse } from "next/server";
import { createDelhiveryShipment } from "@/lib/delhivery";
import { sendOrderToGoogleSheet } from "@/lib/sheet-webhook";
import {
  getOrderById,
  saveOrder,
  updateOrder,
  type OrderRecord,
} from "@/lib/orders";
import {
  acquireRazorpayFulfillmentLock,
  markRazorpayOrderFulfilled,
  verifyRazorpayPaymentSignature,
} from "@/lib/razorpay";
import {
  checkRateLimit,
  VerifyPaymentSchema,
  verifyOrderToken,
} from "@/lib/security";

export async function POST(req: NextRequest) {
  const rateLimited = checkRateLimit(req, "checkout_verify", 20, 60_000);
  if (rateLimited) return rateLimited;

  try {
    const rawBody = await req.json();
    const parsed = VerifyPaymentSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment verification payload." },
        { status: 400 }
      );
    }

    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderToken,
    } = parsed.data;

    let existing = await getOrderById(orderId);
    if (!existing && orderToken) {
      const recovered = verifyOrderToken<OrderRecord>(orderToken);
      if (recovered && recovered.orderId === orderId) {
        existing = recovered;
        await saveOrder(existing);
      }
    }
    if (!existing) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    if (existing.razorpayOrderId !== razorpay_order_id) {
      return NextResponse.json(
        { error: "Order ID mismatch detected." },
        { status: 400 }
      );
    }

    // Always verify Razorpay HMAC-SHA256 signature BEFORE checking fulfillment cache
    const isValid = verifyRazorpayPaymentSignature({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      integrationMode: existing.integrationMode,
    });

    if (!isValid) {
      await updateOrder(orderId, (current) => ({
        ...current,
        paymentStatus: "failed",
      }));
      return NextResponse.json(
        { error: "Payment signature verification failed." },
        { status: 400 }
      );
    }

    // Idempotency: check local state AND Razorpay notes so webhook/verify never double-manifest
    if (existing.paymentStatus === "paid" && existing.shipment) {
      return NextResponse.json({
        verified: true,
        orderId: existing.orderId,
        waybill: existing.shipment.waybill,
        status: existing.shipment.status,
      });
    }

    const lock = await acquireRazorpayFulfillmentLock(razorpay_order_id);
    if (!lock.acquired) {
      return NextResponse.json({
        verified: true,
        orderId: existing.orderId,
        waybill: lock.existingWaybill ?? existing.shipment?.waybill ?? "Manifested",
        status: "Manifested",
      });
    }

    // Manifest shipment on Delhivery One after verified payment
    let shipment: Awaited<ReturnType<typeof createDelhiveryShipment>>;
    let delhiveryError: string | null = null;
    try {
      shipment = await createDelhiveryShipment(existing);
    } catch (shipErr) {
      delhiveryError =
        shipErr instanceof Error ? shipErr.message : "Delhivery shipment failed";
      console.error("Delhivery shipment creation failed after payment:", shipErr);
      shipment = {
        provider: "Delhivery One",
        mode: "live",
        waybill: `MANUAL_CHECK (${delhiveryError.slice(0, 60)})`,
        status: "Pending",
        estimatedDelivery: "To be updated",
        originPin: "500092",
        destinationPin: existing.customer.pincode,
        trackingUrl: "",
        scans: [],
      };
    }

    const updated = await updateOrder(orderId, (current) => ({
      ...current,
      paymentStatus: "paid",
      razorpayPaymentId: razorpay_payment_id,
      shipment,
    }));

    try {
      await sendOrderToGoogleSheet(updated ?? existing, shipment);
    } catch (sheetErr) {
      console.error("Google Sheet webhook error:", sheetErr);
    }

    await markRazorpayOrderFulfilled(razorpay_order_id, shipment.waybill);

    return NextResponse.json({
      verified: true,
      orderId: updated?.orderId ?? orderId,
      waybill: shipment.waybill,
      estimatedDelivery: shipment.estimatedDelivery,
      mode: shipment.mode,
    });
  } catch (err) {
    console.error("verify-payment error:", err);
    return NextResponse.json(
      { error: "Payment verification encountered an error." },
      { status: 500 }
    );
  }
}
