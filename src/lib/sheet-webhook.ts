import type { OrderRecord, ShipmentInfo } from "./orders";

/**
 * Sends verified order, customer, payment, and Delhivery AWB details to a
 * Google Apps Script Web App (which appends a row to Google Sheets / Excel
 * and automatically emails the merchant).
 */
export async function sendOrderToGoogleSheet(
  order: OrderRecord,
  shipment: ShipmentInfo
): Promise<void> {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return;
  }

  const secret = process.env.GOOGLE_SHEET_SECRET?.trim() || "";
  const fullAddress = `${order.customer.addressLine1}${
    order.customer.addressLine2 ? `, ${order.customer.addressLine2}` : ""
  }`;
  const itemsSummary = order.items
    .map((i) => `${i.name} x${i.quantity} (₹${i.priceInr * i.quantity})`)
    .join(" | ");

  const payload = {
    secret,
    createdAt: order.createdAt,
    orderId: order.orderId,
    waybill: shipment.waybill,
    razorpayOrderId: order.razorpayOrderId || "",
    razorpayPaymentId: order.razorpayPaymentId || "",
    paymentStatus: order.paymentStatus,
    customerName: order.customer.name,
    customerEmail: order.customer.email,
    customerPhone: order.customer.phone,
    address: fullAddress,
    city: order.customer.city,
    state: order.customer.state,
    pincode: order.customer.pincode,
    items: itemsSummary,
    totalWeightGrams: order.totalWeightGrams,
    subtotalInr: order.subtotalInr,
    shippingInr: order.shippingInr,
    totalInr: order.totalInr,
  };

  const res = await fetch(webhookUrl, {
    method: "POST",
    redirect: "follow",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });

  const responseText = await res.text();
  if (!res.ok) {
    console.error("Google Sheet webhook failed:", res.status, responseText);
  } else {
    console.log("Google Sheet webhook response:", res.status, responseText);
  }
}
