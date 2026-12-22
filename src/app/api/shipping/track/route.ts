import { NextRequest, NextResponse } from "next/server";
import { trackDelhiveryShipment } from "@/lib/delhivery";
import { getOrderById, getOrderByWaybill } from "@/lib/orders";
import { checkRateLimit } from "@/lib/security";

export async function GET(req: NextRequest) {
  const rateLimited = checkRateLimit(req, "shipping_track", 40, 60_000);
  if (rateLimited) return rateLimited;

  const orderId = req.nextUrl.searchParams.get("orderId")?.trim();
  const waybill = req.nextUrl.searchParams.get("waybill")?.trim();

  if (!orderId && !waybill) {
    return NextResponse.json(
      { error: "Provide an Order ID or Delhivery Waybill (AWB)." },
      { status: 400 }
    );
  }

  if (orderId && !/^ORD-[A-Za-z0-9-]{4,32}$/.test(orderId)) {
    return NextResponse.json(
      { error: "Invalid Order ID format." },
      { status: 400 }
    );
  }

  if (waybill && !/^[A-Za-z0-9_-]{4,40}$/.test(waybill)) {
    return NextResponse.json(
      { error: "Invalid Tracking ID / AWB format." },
      { status: 400 }
    );
  }

  const order = orderId
    ? await getOrderById(orderId)
    : waybill
      ? await getOrderByWaybill(waybill)
      : null;

  if (!order) {
    if (waybill) {
      const liveOnly = await trackDelhiveryShipment(waybill);
      if (liveOnly) {
        return NextResponse.json({ shipment: liveOnly });
      }
      return NextResponse.json({
        shipment: {
          provider: "Delhivery One",
          mode: "live",
          waybill,
          status: "Manifested",
          estimatedDelivery: "2-6 business days",
          originPin: "500092",
          destinationPin: "",
          trackingUrl: `https://www.delhivery.com/track/package/${waybill}`,
          scans: [
            {
              status: "Manifested",
              location: "Hyderabad (500092)",
              timestamp: new Date().toISOString(),
              instructions: "Order manifested. Live scans will update shortly.",
            },
          ],
        },
      });
    }
    return NextResponse.json(
      { error: "No order or shipment found for that reference." },
      { status: 404 }
    );
  }

  const shipment = order.shipment
    ? await trackDelhiveryShipment(order.shipment.waybill, order.shipment)
    : null;

  return NextResponse.json({
    order: {
      orderId: order.orderId,
      createdAt: order.createdAt,
      items: order.items,
      subtotalInr: order.subtotalInr,
      shippingInr: order.shippingInr,
      totalInr: order.totalInr,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      customerCity: order.customer.city,
      customerState: order.customer.state,
      customerPincode: order.customer.pincode,
    },
    shipment,
  });
}
