import { NextRequest, NextResponse } from "next/server";
import { createDelhiveryShipment } from "@/lib/delhivery";
import { getOrderByRazorpayOrderId, updateOrder } from "@/lib/orders";
import { verifyHmacSha256 } from "@/lib/security";
import { sendOrderToGoogleSheet } from "@/lib/sheet-webhook";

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
      };
    };

    const razorpayOrderId = event.payload?.payment?.entity?.order_id;
    const razorpayPaymentId = event.payload?.payment?.entity?.id;
    if (!razorpayOrderId) {
      return NextResponse.json({ received: true });
    }

    const order = await getOrderByRazorpayOrderId(razorpayOrderId);
    if (!order) {
      return NextResponse.json({ received: true });
    }

    if (
      (event.event === "payment.captured" || event.event === "order.paid") &&
      order.paymentStatus !== "paid"
    ) {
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
