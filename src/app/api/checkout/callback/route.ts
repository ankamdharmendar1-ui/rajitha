import { NextRequest, NextResponse } from "next/server";
import { createDelhiveryShipment } from "@/lib/delhivery";
import { sendOrderConfirmationEmail } from "@/lib/email";
import { sendOrderConfirmationSms } from "@/lib/sms";
import { getOrderById, updateOrder } from "@/lib/orders";
import { verifyRazorpayPaymentSignature } from "@/lib/razorpay";

/**
 * Handles Razorpay synchronous POST callback_url (for WebView or redirect flows).
 * Standard web browsers use the client-side `handler` -> /api/checkout/verify.
 */
export async function POST(req: NextRequest) {
  const origin = req.nextUrl.origin;
  const orderId = req.nextUrl.searchParams.get("orderId")?.trim() || "";

  try {
    const formData = await req.formData();
    const razorpay_payment_id =
      formData.get("razorpay_payment_id")?.toString().trim() || "";
    const razorpay_order_id =
      formData.get("razorpay_order_id")?.toString().trim() || "";
    const razorpay_signature =
      formData.get("razorpay_signature")?.toString().trim() || "";
    const errorDesc =
      formData.get("error[description]")?.toString().trim() || "";

    if (errorDesc || !razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
      return NextResponse.redirect(
        `${origin}/checkout?error=${encodeURIComponent(
          errorDesc || "Payment was not completed."
        )}`,
        303
      );
    }

    const order = orderId ? await getOrderById(orderId) : null;
    if (!order || order.razorpayOrderId !== razorpay_order_id) {
      return NextResponse.redirect(
        `${origin}/checkout?error=${encodeURIComponent("Order verification failed.")}`,
        303
      );
    }

    if (order.paymentStatus === "paid" && order.shipment) {
      return NextResponse.redirect(
        `${origin}/track?orderId=${encodeURIComponent(
          order.orderId
        )}&waybill=${encodeURIComponent(order.shipment.waybill)}`,
        303
      );
    }

    const isValid = verifyRazorpayPaymentSignature({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      integrationMode: order.integrationMode,
    });

    if (!isValid) {
      await updateOrder(order.orderId, (current) => ({
        ...current,
        paymentStatus: "failed",
      }));
      return NextResponse.redirect(
        `${origin}/checkout?error=${encodeURIComponent(
          "Payment signature verification failed."
        )}`,
        303
      );
    }

    const shipment = await createDelhiveryShipment(order);
    const updated = await updateOrder(order.orderId, (current) => ({
      ...current,
      paymentStatus: "paid",
      razorpayPaymentId: razorpay_payment_id,
      shipment,
    }));

    try {
      await Promise.all([
        sendOrderConfirmationEmail(updated ?? order, shipment),
        sendOrderConfirmationSms(updated ?? order, shipment),
      ]);
    } catch (notifyErr) {
      console.error("Confirmation notification error:", notifyErr);
    }

    return NextResponse.redirect(
      `${origin}/track?orderId=${encodeURIComponent(
        order.orderId
      )}&waybill=${encodeURIComponent(shipment.waybill)}`,
      303
    );
  } catch (err) {
    console.error("razorpay callback error:", err);
    return NextResponse.redirect(
      `${origin}/checkout?error=${encodeURIComponent(
        "Unable to verify payment callback."
      )}`,
      303
    );
  }
}
