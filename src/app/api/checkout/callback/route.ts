import { NextRequest, NextResponse } from "next/server";
import { createDelhiveryShipment } from "@/lib/delhivery";
import { getOrderById, updateOrder } from "@/lib/orders";
import {
  acquireRazorpayFulfillmentLock,
  markRazorpayOrderFulfilled,
  verifyRazorpayPaymentSignature,
} from "@/lib/razorpay";
import { sendOrderToGoogleSheet } from "@/lib/sheet-webhook";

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

    // Always verify Razorpay signature BEFORE returning cached fulfillment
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

    if (order.paymentStatus === "paid" && order.shipment) {
      return NextResponse.redirect(
        `${origin}/track?orderId=${encodeURIComponent(
          order.orderId
        )}&waybill=${encodeURIComponent(order.shipment.waybill)}`,
        303
      );
    }

    const lock = await acquireRazorpayFulfillmentLock(razorpay_order_id);
    if (!lock.acquired) {
      return NextResponse.redirect(
        `${origin}/track?orderId=${encodeURIComponent(
          order.orderId
        )}&waybill=${encodeURIComponent(
          lock.existingWaybill ?? order.shipment?.waybill ?? ""
        )}`,
        303
      );
    }

    let shipment: Awaited<ReturnType<typeof createDelhiveryShipment>>;
    try {
      shipment = await createDelhiveryShipment(order);
    } catch (shipErr) {
      const msg =
        shipErr instanceof Error ? shipErr.message : "Delhivery shipment failed";
      console.error("Callback Delhivery shipment failed:", shipErr);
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

    const updated = await updateOrder(order.orderId, (current) => ({
      ...current,
      paymentStatus: "paid",
      razorpayPaymentId: razorpay_payment_id,
      shipment,
    }));

    try {
      await sendOrderToGoogleSheet(updated ?? order, shipment);
    } catch (sheetErr) {
      console.error("Google Sheet webhook error:", sheetErr);
    }

    await markRazorpayOrderFulfilled(razorpay_order_id, shipment.waybill);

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
