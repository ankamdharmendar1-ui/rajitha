import { NextRequest, NextResponse } from "next/server";
import { createDelhiveryShipment } from "@/lib/delhivery";
import { sendOrderConfirmationEmail } from "@/lib/email";
import { sendOrderConfirmationSms } from "@/lib/sms";
import {
  getOrderById,
  saveOrder,
  updateOrder,
  type OrderRecord,
} from "@/lib/orders";
import { verifyRazorpayPaymentSignature } from "@/lib/razorpay";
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

    // Idempotency: if already paid and manifested, return existing info
    if (existing.paymentStatus === "paid" && existing.shipment) {
      return NextResponse.json({
        verified: true,
        orderId: existing.orderId,
        waybill: existing.shipment.waybill,
        status: existing.shipment.status,
      });
    }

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

    // Manifest shipment on Delhivery One after verified payment
    const shipment = await createDelhiveryShipment(existing);

    const updated = await updateOrder(orderId, (current) => ({
      ...current,
      paymentStatus: "paid",
      razorpayPaymentId: razorpay_payment_id,
      shipment,
    }));

    try {
      await Promise.all([
        sendOrderConfirmationEmail(updated ?? existing, shipment),
        sendOrderConfirmationSms(updated ?? existing, shipment),
      ]);
    } catch (notifyErr) {
      console.error("Confirmation notification error:", notifyErr);
    }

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
