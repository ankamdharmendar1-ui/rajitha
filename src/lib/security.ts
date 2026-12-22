import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// In-memory sliding-window rate limiter per IP+route
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  req: NextRequest,
  routeKey: string,
  maxRequests = 30,
  windowMs = 60_000
): NextResponse | null {
  const ip =
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  const key = `${routeKey}:${ip}`;
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (entry.count >= maxRequests) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)),
        },
      }
    );
  }

  entry.count += 1;
  return null;
}

/**
 * Constant-time HMAC-SHA256 signature verification to prevent timing attacks.
 */
export function verifyHmacSha256(
  payload: string,
  expectedSignature: string,
  secret: string
): boolean {
  if (!payload || !expectedSignature || !secret) return false;
  const computed = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  const a = Buffer.from(computed, "utf8");
  const b = Buffer.from(expectedSignature, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Strict validation schemas for e-commerce checkout & shipping inputs.
 */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function normalizeIndianPincode(raw: string): string {
  return raw.replace(/\s+/g, "").trim();
}

export const PincodeSchema = z.preprocess(
  (v) => (typeof v === "string" ? normalizeIndianPincode(v) : v),
  z.string().regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit Indian PIN code")
);

export const CartItemInputSchema = z.object({
  productId: z.string().trim().min(1).max(64),
  quantity: z.number().int().min(1).max(20),
});

export const CustomerSchema = z.object({
  name: z.string().trim().min(2, "Full name is required").max(100),
  email: z
    .string()
    .trim()
    .max(150)
    .refine(
      (v) => v === "" || z.string().email().safeParse(v).success,
      "Valid email address is required"
    )
    .optional()
    .default(""),
  phone: z.preprocess(
    (v) => (typeof v === "string" ? normalizeIndianPhone(v) : v),
    z
      .string()
      .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number")
  ),
  addressLine1: z
    .string()
    .trim()
    .min(5, "Street address is required")
    .max(200),
  addressLine2: z
    .string()
    .trim()
    .min(3, "Landmark / Address Line 2 is required")
    .max(200),
  city: z.string().trim().min(2, "City / Town / Village is required").max(80),
  state: z.string().trim().min(2, "State is required").max(80),
  pincode: PincodeSchema,
});

export const CreateOrderSchema = z.object({
  items: z.array(CartItemInputSchema).min(1, "Cart cannot be empty").max(25),
  customer: CustomerSchema,
  paymentMethod: z.literal("razorpay"),
});

export const VerifyPaymentSchema = z.object({
  orderId: z.string().trim().min(1).max(64),
  razorpay_order_id: z.string().trim().min(1).max(100),
  razorpay_payment_id: z.string().trim().min(1).max(100),
  razorpay_signature: z.string().trim().min(1).max(200),
  orderToken: z.string().trim().optional(),
});

/**
 * Stateless HMAC-SHA256 signed order token so serverless isolates (Cloudflare Workers)
 * can securely recover a pending order during payment verification without tampering.
 */
function getOrderTokenSecret(): string {
  return (
    process.env.RAZORPAY_KEY_SECRET?.trim() ||
    process.env.DELHIVERY_API_TOKEN?.trim() ||
    "local-dev-order-token-secret"
  );
}

export function signOrderToken(order: object): string {
  const payload = Buffer.from(JSON.stringify(order), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getOrderTokenSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyOrderToken<T>(token: string | undefined): T | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!verifyHmacSha256(payload, sig, getOrderTokenSecret())) return null;
  try {
    const json = Buffer.from(payload, "base64url").toString("utf8");
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}
