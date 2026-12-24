import crypto from "node:crypto";
import Razorpay from "razorpay";
import { verifyHmacSha256 } from "./security";

export function isRazorpayLiveConfigured(): boolean {
  return Boolean(
    process.env.RAZORPAY_KEY_ID?.trim() &&
      process.env.RAZORPAY_KEY_SECRET?.trim()
  );
}

export function getRazorpayPublicKey(): string {
  return (
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim() ||
    process.env.RAZORPAY_KEY_ID?.trim() ||
    "rzp_test_demo_mode"
  );
}

export async function createRazorpayOrder(params: {
  amountInr: number;
  receiptOrderId: string;
  customerEmail: string;
  notes?: Record<string, string>;
}): Promise<{
  razorpayOrderId: string;
  amountPaise: number;
  currency: "INR";
  mode: "live" | "demo";
  keyId: string;
}> {
  const amountPaise = Math.round(params.amountInr * 100);
  if (!Number.isFinite(amountPaise) || amountPaise < 100) {
    throw new Error("Order amount must be at least 100 paise (₹1.00).");
  }

  if (!isRazorpayLiveConfigured()) {
    const demoId = `order_demo_${crypto.randomBytes(6).toString("hex")}`;
    return {
      razorpayOrderId: demoId,
      amountPaise,
      currency: "INR",
      mode: "demo",
      keyId: "rzp_test_demo_mode",
    };
  }

  const client = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!.trim(),
    key_secret: process.env.RAZORPAY_KEY_SECRET!.trim(),
  });

  const order = await client.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: params.receiptOrderId,
    notes: {
      storeOrderId: params.receiptOrderId,
      customerEmail: params.customerEmail,
      ...(params.notes ?? {}),
    },
  });

  return {
    razorpayOrderId: order.id,
    amountPaise: Number(order.amount),
    currency: "INR",
    mode: "live",
    keyId: getRazorpayPublicKey(),
  };
}

export async function fetchRazorpayOrderNotes(
  razorpayOrderId: string
): Promise<Record<string, string> | null> {
  if (!isRazorpayLiveConfigured() || !razorpayOrderId) return null;
  const keyId = process.env.RAZORPAY_KEY_ID!.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET!.trim();
  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  const res = await fetch(
    `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpayOrderId)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );
  if (!res.ok) return null;
  const data = (await res.json()) as { notes?: Record<string, string> };
  return data.notes ?? null;
}

export async function markRazorpayOrderFulfilled(
  razorpayOrderId: string,
  waybill: string
): Promise<void> {
  if (!isRazorpayLiveConfigured() || !razorpayOrderId) return;
  try {
    const keyId = process.env.RAZORPAY_KEY_ID!.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET!.trim();
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    // Fetch existing notes so PATCH merges cleanly without wiping customer/items notes
    const existingNotes = (await fetchRazorpayOrderNotes(razorpayOrderId)) ?? {};
    const isRealWaybill =
      Boolean(waybill) && !waybill.startsWith("MANUAL_CHECK");

    await fetch(
      `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpayOrderId)}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          notes: {
            ...existingNotes,
            fulfilled: isRealWaybill ? "true" : "manual_check",
            delhiveryWaybill: waybill.slice(0, 200),
          },
        }),
      }
    );
  } catch (err) {
    console.error("Failed to mark Razorpay order fulfilled:", err);
  }
}

export interface FulfillmentLockResult {
  acquired: boolean;
  existingWaybill?: string;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Distributed idempotency lock across Cloudflare Worker isolates using Razorpay Order Notes.
 * Prevents /api/checkout/verify, /api/checkout/callback, and /api/webhooks/razorpay
 * from simultaneously creating duplicate Delhivery shipments for the same order.
 */
export async function acquireRazorpayFulfillmentLock(
  razorpayOrderId: string
): Promise<FulfillmentLockResult> {
  if (!isRazorpayLiveConfigured() || !razorpayOrderId) {
    return { acquired: true };
  }

  try {
    const notes = (await fetchRazorpayOrderNotes(razorpayOrderId)) ?? {};
    if (notes.fulfilled === "true" && notes.delhiveryWaybill) {
      return { acquired: false, existingWaybill: notes.delhiveryWaybill };
    }

    const claimAgeMs = Date.now() - Number(notes.claimTs || 0);
    if (notes.fulfilled === "claiming" && claimAgeMs >= 0 && claimAgeMs < 25_000) {
      // Another worker is actively manifesting on Delhivery; wait and read its result
      await sleep(2500);
      const refreshed = (await fetchRazorpayOrderNotes(razorpayOrderId)) ?? {};
      if (refreshed.fulfilled === "true" && refreshed.delhiveryWaybill) {
        return { acquired: false, existingWaybill: refreshed.delhiveryWaybill };
      }
      if (refreshed.fulfilled === "claiming") {
        return { acquired: false, existingWaybill: refreshed.delhiveryWaybill };
      }
    }

    const keyId = process.env.RAZORPAY_KEY_ID!.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET!.trim();
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const claimId = crypto.randomBytes(8).toString("hex");

    await fetch(
      `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpayOrderId)}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          notes: {
            ...notes,
            fulfilled: "claiming",
            claimId,
            claimTs: String(Date.now()),
          },
        }),
      }
    );

    // Brief pause to detect concurrent PATCH overwrites from another isolate
    await sleep(250);
    const verifyNotes = (await fetchRazorpayOrderNotes(razorpayOrderId)) ?? {};
    if (verifyNotes.fulfilled === "true" && verifyNotes.delhiveryWaybill) {
      return { acquired: false, existingWaybill: verifyNotes.delhiveryWaybill };
    }
    if (verifyNotes.claimId && verifyNotes.claimId !== claimId) {
      await sleep(2500);
      const afterWait = (await fetchRazorpayOrderNotes(razorpayOrderId)) ?? {};
      return {
        acquired: false,
        existingWaybill: afterWait.delhiveryWaybill,
      };
    }

    return { acquired: true };
  } catch (err) {
    console.error("Failed to acquire Razorpay fulfillment lock:", err);
    return { acquired: true };
  }
}

export function verifyRazorpayPaymentSignature(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  integrationMode: "live" | "demo";
}): boolean {
  if (params.integrationMode === "demo" || !isRazorpayLiveConfigured()) {
    // In demo mode, accept the deterministic demo signature generated by our sandbox simulator
    return (
      params.razorpaySignature.startsWith("demo_sig_") &&
      params.razorpayPaymentId.startsWith("pay_demo_")
    );
  }

  const secret = process.env.RAZORPAY_KEY_SECRET!.trim();
  const payload = `${params.razorpayOrderId}|${params.razorpayPaymentId}`;
  return verifyHmacSha256(payload, params.razorpaySignature, secret);
}
