"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { calculateShippingInr, getShippingZoneNote } from "@/lib/catalog";
import {
  ALL_INDIA_STATES,
  getCitySuggestions,
} from "@/lib/india-locations";
import { trackStoreEvent } from "@/lib/track-client";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

interface DemoPaymentModalData {
  orderId: string;
  razorpayOrderId: string;
  amountPaise: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

async function ensureRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (window.Razorpay) return true;
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Razorpay)), {
        once: true,
      });
      existing.addEventListener("error", () => resolve(false), { once: true });
      setTimeout(() => resolve(Boolean(window.Razorpay)), 3500);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalInr, totalWeightGrams, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [serviceability, setServiceability] = useState<{
    loading: boolean;
    checkedPin?: string;
    serviceable?: boolean;
    codAvailable?: boolean;
    message?: string;
    error?: string;
  }>({ loading: false });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [demoModal, setDemoModal] = useState<DemoPaymentModalData | null>(null);
  const [cityOpen, setCityOpen] = useState(false);

  const sortedStates = [...ALL_INDIA_STATES].sort((a, b) => a.localeCompare(b));
  const citySuggestions = getCitySuggestions(form.city, form.state);

  const shippingLocation = {
    state: form.state,
    city: form.city,
    pincode: form.pincode,
  };
  const shippingInr = calculateShippingInr(
    items.map((i) => ({ productId: i.product.id })),
    shippingLocation
  );
  const shippingZoneNote = getShippingZoneNote(shippingLocation);
  const totalInr = subtotalInr + shippingInr;

  // Auto-check Delhivery One serviceability when a valid 6-digit PIN is entered
  useEffect(() => {
    const pin = form.pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(pin) || pin === serviceability.checkedPin) {
      return;
    }

    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setServiceability({ loading: true, checkedPin: pin });
      }
    });

    fetch(`/api/shipping/serviceability?pincode=${encodeURIComponent(pin)}`)
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (!ok) {
          setServiceability({
            loading: false,
            checkedPin: pin,
            error: data.error || "Could not verify PIN code.",
          });
          return;
        }
        setServiceability({
          loading: false,
          checkedPin: pin,
          serviceable: data.serviceable,
          codAvailable: data.codAvailable,
          message: data.message,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setServiceability({
            loading: false,
            checkedPin: pin,
            error: "Network error checking PIN code.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [form.pincode, serviceability.checkedPin]);

  async function verifyAndRedirect(payload: {
    orderId: string;
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    orderToken?: string;
  }) {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      let res: Response | null = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          res = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          break;
        } catch (netErr) {
          if (attempt === 1) throw netErr;
          await new Promise((r) => setTimeout(r, 1500));
        }
      }
      if (!res) throw new Error("Network error");
      const data = await res.json();
      if (!res.ok || !data.verified) {
        setErrorMsg(data.error || "Payment verification failed.");
        setSubmitting(false);
        return;
      }

      try {
        const key = "rajitha_recent_orders_v1";
        const prev = JSON.parse(localStorage.getItem(key) || "[]");
        const next = [
          {
            orderId: data.orderId,
            waybill: data.waybill,
            totalInr,
            createdAt: new Date().toISOString(),
            items: items.map((i) => ({
              productId: i.product.id,
              name: i.product.name,
              priceInr: i.product.priceInr,
              quantity: i.quantity,
            })),
          },
          ...(Array.isArray(prev) ? prev : []),
        ].slice(0, 10);
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }

      clearCart();
      router.push(
        `/track?orderId=${encodeURIComponent(data.orderId)}&waybill=${encodeURIComponent(
          data.waybill
        )}`
      );
    } catch {
      setErrorMsg(
        `Network error verifying payment for Order ${payload.orderId}. If amount was debited, your order will be processed automatically.`
      );
      setSubmitting(false);
    }
  }

  async function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    trackStoreEvent("checkout_start", `${items.length} items`);
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const cleanPhone = form.phone
        .replace(/\D/g, "")
        .replace(/^91(?=[6-9][0-9]{9}$)/, "")
        .replace(/^0(?=[6-9][0-9]{9}$)/, "");
      const cleanPin = form.pincode.replace(/\s+/g, "").trim();

      const res = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
          customer: {
            ...form,
            phone: cleanPhone,
            pincode: cleanPin,
          },
          paymentMethod: "razorpay",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const firstFieldErr =
          data.details && typeof data.details === "object"
            ? (Object.values(data.details).flat()[0] as string | undefined)
            : undefined;
        setErrorMsg(
          firstFieldErr ||
            data.error ||
            "Checkout failed. Please check your details."
        );
        setSubmitting(false);
        return;
      }

      // Razorpay Demo/Sandbox Simulator if API keys aren't configured yet
      if (data.mode === "demo") {
        setSubmitting(false);
        setDemoModal({
          orderId: data.orderId,
          razorpayOrderId: data.razorpayOrderId,
          amountPaise: data.amountPaise,
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: cleanPhone,
        });
        return;
      }

      // Live Razorpay Checkout Modal (ensure script loaded on slow mobile networks)
      const rzpReady = await ensureRazorpayScript();
      if (!rzpReady || !window.Razorpay) {
        setErrorMsg(
          "Razorpay Checkout script failed to load. Please refresh and try again."
        );
        setSubmitting(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amountPaise,
        currency: data.currency,
        name: "Rajitha's Kitchen",
        description: `Order ${data.orderId}`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: form.name,
          email: form.email.trim() || undefined,
          contact: `+91${form.phone}`,
        },
        theme: { color: "#2563eb" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          await verifyAndRedirect({
            orderId: data.orderId,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            orderToken: data.orderToken,
          });
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            setErrorMsg("Payment window was closed before completion.");
          },
        },
      }) as {
        open: () => void;
        on?: (
          event: string,
          cb: (res: { error?: { description?: string } }) => void
        ) => void;
      };

      rzp.on?.("payment.failed", (response) => {
        setSubmitting(false);
        setErrorMsg(
          response.error?.description ||
            "Payment failed. Please try again with another method."
        );
      });

      rzp.open();
    } catch {
      setErrorMsg("Network error initiating checkout. Please try again.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Add some products before proceeding to checkout.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Store
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left: Shipping & Payment Form */}
        <form
          onSubmit={handleCheckoutSubmit}
          className="space-y-6 lg:col-span-7"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h1 className="text-xl font-bold text-slate-900">
              Shipping Address
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              All fields are validated server-side before creating an order.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aarav Sharma"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="aarav@example.com (optional)"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  10-Digit Mobile Number
                </label>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={14}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="9876543210"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">
                  Address Line 1
                </label>
                <input
                  required
                  type="text"
                  value={form.addressLine1}
                  onChange={(e) =>
                    setForm({ ...form, addressLine1: e.target.value })
                  }
                  placeholder="Flat 402, Greenview Residency, MG Road"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">
                  Landmark / Address Line 2
                </label>
                <input
                  required
                  type="text"
                  value={form.addressLine2}
                  onChange={(e) =>
                    setForm({ ...form, addressLine2: e.target.value })
                  }
                  placeholder="Near Metro Station"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  State
                </label>
                <select
                  required
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="">Select State</option>
                  {sortedStates.map((stateName) => (
                    <option key={stateName} value={stateName}>
                      {stateName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <label className="block text-xs font-medium text-slate-700">
                  City / Town / Village
                </label>
                <input
                  required
                  type="text"
                  autoComplete="off"
                  value={form.city}
                  onFocus={() => setCityOpen(true)}
                  onBlur={() => setTimeout(() => setCityOpen(false), 150)}
                  onChange={(e) => {
                    setForm({ ...form, city: e.target.value });
                    setCityOpen(true);
                  }}
                  placeholder="Hyderabad"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
                {cityOpen && citySuggestions.length > 0 && (
                  <ul className="absolute z-30 mt-1 max-h-48 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                    {citySuggestions.map((item) => (
                      <li key={`${item.state}-${item.city}`}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setForm((prev) => ({
                              ...prev,
                              city: item.city,
                              state: prev.state.trim() || item.state,
                            }));
                            setCityOpen(false);
                          }}
                          className="flex w-full items-center justify-between px-3.5 py-2 text-left text-sm text-slate-800 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                        >
                          <span>{item.city}</span>
                          {!form.state.trim() && (
                            <span className="text-xs text-slate-400">
                              {item.state}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">
                  6-Digit PIN Code
                </label>
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) =>
                    setForm({ ...form, pincode: e.target.value })
                  }
                  placeholder="560001"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
                {serviceability.loading && (
                  <p className="mt-1.5 text-xs text-slate-500">
                    Checking delivery availability...
                  </p>
                )}
                {serviceability.message && (
                  <p
                    className={`mt-1.5 flex items-center gap-1.5 text-xs font-medium ${
                      serviceability.serviceable
                        ? "text-emerald-700"
                        : "text-rose-600"
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5" />
                    {serviceability.message}
                  </p>
                )}
                {serviceability.error && (
                  <p className="mt-1.5 text-xs text-rose-600">
                    {serviceability.error}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900">
              Payment Method
            </h2>
            <div className="mt-4">
              <div className="flex flex-col items-start rounded-xl border border-blue-600 bg-blue-50/50 p-4 text-left ring-1 ring-blue-600">
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">
                    Razorpay Online
                  </span>
                  <CreditCard className="h-4 w-4 text-blue-600" />
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  UPI, Cards, Netbanking &amp; Wallets
                </p>
                <span
                  className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    shippingInr === 0
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {shippingInr === 0
                    ? "✓ Free Delivery (Telangana & Andhra Pradesh)"
                    : shippingInr === 45
                    ? "₹45 Delivery Charge (Free with any Podi/Paste)"
                    : `₹${shippingInr} Delivery Charge (${shippingZoneNote})`}
                </span>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Free delivery is for Telangana &amp; Andhra Pradesh only • ₹50
                  Karnataka &amp; Tamil Nadu • ₹100 other states
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Order Summary (shown above Pay button) */}
          <div className="lg:hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-900">{product.name}</p>
                    <p className="text-xs text-slate-500">
                      Qty {quantity} • {product.weightGrams * quantity}g
                    </p>
                  </div>
                  <span className="font-semibold text-slate-900">
                    ₹{(product.priceInr * quantity).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{subtotalInr.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping ({totalWeightGrams}g)</span>
                <span
                  className={`font-semibold ${
                    shippingInr === 0 ? "text-emerald-700" : "text-slate-900"
                  }`}
                >
                  {shippingInr === 0 ? "FREE" : `₹${shippingInr}`}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">{shippingZoneNote}</p>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                <span>Total Payable</span>
                <span>₹{totalInr.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || serviceability.serviceable === false}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
          >
            <Lock className="h-4 w-4" />
            {submitting
              ? "Processing..."
              : `Pay ₹${totalInr.toLocaleString("en-IN")} Securely`}
          </button>
        </form>

        {/* Right: Desktop Order Summary */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-900">{product.name}</p>
                    <p className="text-xs text-slate-500">
                      Qty {quantity} • {product.weightGrams * quantity}g
                    </p>
                  </div>
                  <span className="font-semibold text-slate-900">
                    ₹{(product.priceInr * quantity).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{subtotalInr.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping ({totalWeightGrams}g)</span>
                <span
                  className={`font-semibold ${
                    shippingInr === 0 ? "text-emerald-700" : "text-slate-900"
                  }`}
                >
                  {shippingInr === 0 ? "FREE" : `₹${shippingInr}`}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">{shippingZoneNote}</p>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                <span>Total Payable</span>
                <span>₹{totalInr.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              <p>
                Prices are verified on our server. Razorpay payments require
                HMAC-SHA256 signature verification before your order is
                dispatched.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Demo Razorpay Modal (shown when RAZORPAY_KEY_ID is not set) */}
      {demoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                  Razorpay Sandbox Simulator
                </span>
                <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-bold text-white">
                  DEMO MODE
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold">
                ₹{(demoModal.amountPaise / 100).toLocaleString("en-IN")}
              </p>
              <p className="mt-0.5 text-xs text-blue-100">
                Order: {demoModal.orderId} • {demoModal.customerEmail}
              </p>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs leading-relaxed text-slate-600">
                Live Razorpay API keys are not set in{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5">
                  .env.local
                </code>{" "}
                yet. Simulate a Razorpay checkout outcome below to test
                server-side verification and automatic shipment creation:
              </p>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const modal = demoModal;
                    setDemoModal(null);
                    verifyAndRedirect({
                      orderId: modal.orderId,
                      razorpay_order_id: modal.razorpayOrderId,
                      razorpay_payment_id: `pay_demo_${Date.now()}`,
                      razorpay_signature: `demo_sig_${modal.razorpayOrderId}`,
                    });
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Simulate Successful UPI / Card Payment
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDemoModal(null);
                    setErrorMsg("Demo payment cancelled by user.");
                  }}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
