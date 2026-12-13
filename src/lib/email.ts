import type { OrderRecord, ShipmentInfo } from "./orders";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://rajithakitchen.store";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Sends an order confirmation email containing Order ID, Delhivery AWB,
 * itemized summary, and direct tracking link via Resend REST API.
 */
export async function sendOrderConfirmationEmail(
  order: OrderRecord,
  shipment: ShipmentInfo
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return;
  }

  const from =
    process.env.EMAIL_FROM?.trim() ||
    "Rajitha's Kitchen <contact@rajithakitchen.store>";
  const merchantCopy = process.env.MERCHANT_NOTIFY_EMAIL?.trim();
  const trackUrl = `${SITE_URL}/track?orderId=${encodeURIComponent(
    order.orderId
  )}&waybill=${encodeURIComponent(shipment.waybill)}`;

  const itemRows = order.items
    .map(
      (item) => `
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;">
            ${escapeHtml(item.name)} &times; ${item.quantity}
          </td>
          <td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:14px;text-align:right;font-weight:600;">
            &#8377;${(item.priceInr * item.quantity).toLocaleString("en-IN")}
          </td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#ffffff;color:#0f172a;">
      <h2 style="margin:0 0 8px;font-size:20px;color:#0f172a;">Thank you for ordering from Rajitha's Kitchen!</h2>
      <p style="margin:0 0 20px;font-size:14px;color:#475569;">
        Hi ${escapeHtml(order.customer.name)}, your payment is confirmed and your order has been scheduled for dispatch.
      </p>

      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:20px;">
        <p style="margin:0 0 6px;font-size:13px;color:#475569;">
          <strong>Order ID:</strong> <span style="font-family:monospace;color:#0f172a;">${escapeHtml(order.orderId)}</span>
        </p>
        <p style="margin:0 0 6px;font-size:13px;color:#475569;">
          <strong>Tracking ID (AWB):</strong> <span style="font-family:monospace;color:#0f172a;">${escapeHtml(shipment.waybill)}</span>
        </p>
        <p style="margin:0;font-size:13px;color:#475569;">
          <strong>Estimated Delivery:</strong> ${escapeHtml(shipment.estimatedDelivery)}
        </p>
      </div>

      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
        <tbody>
          ${itemRows}
          <tr>
            <td style="padding:12px 0 0;font-size:15px;font-weight:700;color:#0f172a;">Total Paid</td>
            <td style="padding:12px 0 0;font-size:15px;font-weight:700;color:#0f172a;text-align:right;">
              &#8377;${order.totalInr.toLocaleString("en-IN")}
            </td>
          </tr>
        </tbody>
      </table>

      <a href="${trackUrl}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 20px;border-radius:10px;">
        Track Your Order
      </a>

      <p style="margin:24px 0 0;font-size:12px;color:#64748b;line-height:1.5;">
        Questions? Reply to <a href="mailto:contact@rajithakitchen.store" style="color:#2563eb;">contact@rajithakitchen.store</a> or call +91 9121560613.<br/>
        Rajitha's Kitchen • Hyderabad, Telangana – 500092 • FSSAI Lic. No.: 23626010000212
      </p>
    </div>
  `;

  const recipients = [order.customer.email];
  if (merchantCopy && merchantCopy !== order.customer.email) {
    recipients.push(merchantCopy);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: recipients,
      reply_to: "contact@rajithakitchen.store",
      subject: `Order Confirmed (${order.orderId}) • AWB: ${shipment.waybill}`,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Resend email failed:", res.status, errText);
  }
}
