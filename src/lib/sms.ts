import type { OrderRecord, ShipmentInfo } from "./orders";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://rajithakitchen.store";

/**
 * Sends an automatic SMS with Order ID, AWB tracking number, and tracking link
 * using Fast2SMS (https://www.fast2sms.com/).
 * Configure FAST2SMS_API_KEY in .env.local / Cloudflare Secrets.
 */
export async function sendOrderConfirmationSms(
  order: OrderRecord,
  shipment: ShipmentInfo
): Promise<void> {
  const apiKey = process.env.FAST2SMS_API_KEY?.trim();
  if (!apiKey) {
    return;
  }

  const route = process.env.FAST2SMS_ROUTE?.trim() || "q";
  const merchantPhone = process.env.MERCHANT_NOTIFY_PHONE?.trim();

  const numbers = [order.customer.phone];
  if (
    merchantPhone &&
    /^[6-9][0-9]{9}$/.test(merchantPhone) &&
    merchantPhone !== order.customer.phone
  ) {
    numbers.push(merchantPhone);
  }

  const trackUrl = `${SITE_URL}/track?orderId=${encodeURIComponent(
    order.orderId
  )}&waybill=${encodeURIComponent(shipment.waybill)}`;

  const message = `Rajitha's Kitchen: Order ${order.orderId} confirmed (Rs.${order.totalInr}). AWB: ${shipment.waybill}. Track: ${trackUrl}`;

  const res = await fetch("https://www.fast2sms.com/dev/bulkV2", {
    method: "POST",
    headers: {
      authorization: apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      route,
      message,
      language: "english",
      flash: 0,
      numbers: numbers.join(","),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Fast2SMS failed:", res.status, errText);
  }
}
