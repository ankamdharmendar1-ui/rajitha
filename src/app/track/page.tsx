"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Package,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { ShipmentInfo } from "@/lib/orders";

interface TrackedOrderResponse {
  order?: {
    orderId: string;
    createdAt: string;
    items: Array<{
      productId: string;
      name: string;
      priceInr: number;
      quantity: number;
    }>;
    subtotalInr: number;
    shippingInr: number;
    totalInr: number;
    paymentMethod: "razorpay" | "cod";
    paymentStatus: string;
    customerCity: string;
    customerState: string;
    customerPincode: string;
  };
  shipment: ShipmentInfo | null;
}

function TrackContent() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get("orderId") ?? "";
  const initialWaybill = searchParams.get("waybill") ?? "";

  const [query, setQuery] = useState(initialOrderId || initialWaybill);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackedOrderResponse | null>(null);

  const [recentOrders, setRecentOrders] = useState<
    Array<{
      orderId: string;
      waybill: string;
      totalInr: number;
      createdAt: string;
      items: Array<{
        productId: string;
        name: string;
        priceInr: number;
        quantity: number;
      }>;
    }>
  >([]);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("rajitha_recent_orders_v1") || "[]"
        );
        if (Array.isArray(saved)) {
          setRecentOrders(saved);
        }
      } catch {
        // Ignore storage errors
      }
    });
  }, []);

  const fetchTracking = useCallback(
    async (refValue: string, fallbackWaybill?: string) => {
      const clean = refValue.trim();
      if (!clean) return;

      setLoading(true);
      setError(null);

      // Check local recent orders for waybill if user searched by ORD-...
      const localMatch = recentOrders.find(
        (o) => o.orderId === clean || o.waybill === clean
      );
      const rawWaybill =
        fallbackWaybill || localMatch?.waybill || (clean.startsWith("ORD-") ? "" : clean);
      const effectiveWaybill = rawWaybill.startsWith("MANUAL_CHECK")
        ? ""
        : rawWaybill;

      const params = new URLSearchParams();
      if (clean.startsWith("ORD-")) {
        params.set("orderId", clean);
        if (effectiveWaybill) params.set("waybill", effectiveWaybill);
      } else {
        params.set("waybill", clean);
      }

      try {
        const res = await fetch(`/api/shipping/track?${params.toString()}`);
        const data = await res.json();
        if (!res.ok) {
          setResult(null);
          setError(data.error || "Order or shipment not found.");
        } else {
          if (!data.order && localMatch) {
            data.order = {
              orderId: localMatch.orderId,
              createdAt: localMatch.createdAt,
              items: localMatch.items,
              subtotalInr: localMatch.totalInr,
              shippingInr: 0,
              totalInr: localMatch.totalInr,
              paymentMethod: "razorpay",
              paymentStatus: "paid",
              customerCity: "",
              customerState: "",
              customerPincode: data.shipment?.destinationPin || "",
            };
          }
          setResult(data);
        }
      } catch {
        setError("Network error fetching tracking details.");
      } finally {
        setLoading(false);
      }
    },
    [recentOrders]
  );

  useEffect(() => {
    if (!initialOrderId && !initialWaybill) return;
    queueMicrotask(() => {
      if (initialOrderId) {
        fetchTracking(initialOrderId, initialWaybill);
      } else if (initialWaybill) {
        fetchTracking(initialWaybill, initialWaybill);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialOrderId, initialWaybill]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    fetchTracking(query);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
          <Truck className="h-3.5 w-3.5" />
          Live Order Tracking
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Track Your Order &amp; Shipment
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter your Order ID (e.g. <code className="font-mono">ORD-...</code>)
          or Tracking ID / AWB.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="mx-auto mt-8 flex max-w-xl gap-2"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Order ID or Tracking ID (AWB)..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
        >
          {loading ? "Searching..." : "Track"}
        </button>
      </form>

      {error && (
        <div className="mx-auto mt-6 max-w-xl rounded-xl border border-rose-200 bg-rose-50 p-4 text-center text-sm text-rose-700">
          {error}
        </div>
      )}

      {!result && recentOrders.length > 0 && (
        <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-sm font-bold text-slate-900">
            Your Recent Orders
          </h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {recentOrders.map((ord) => (
              <li
                key={ord.orderId}
                className="flex items-center justify-between py-3 text-xs"
              >
                <div>
                  <p className="font-mono font-semibold text-slate-900">
                    {ord.orderId}
                  </p>
                  <p className="text-slate-500">
                    AWB: <span className="font-mono">{ord.waybill}</span> • ₹
                    {ord.totalInr.toLocaleString("en-IN")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuery(ord.orderId);
                    fetchTracking(ord.orderId, ord.waybill);
                  }}
                  className="rounded-lg bg-blue-50 px-3 py-1.5 font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer"
                >
                  Track
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {result && (
        <div className="mt-10 space-y-6">
          {result.order && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">Order ID</p>
                  <p className="text-lg font-bold text-slate-900 font-mono">
                    {result.order.orderId}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {result.order.paymentStatus === "paid"
                      ? "Razorpay Paid & Verified"
                      : result.order.paymentStatus === "cod_confirmed"
                        ? "COD Confirmed"
                        : result.order.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Destination</p>
                  <p className="font-medium text-slate-900">
                    {result.order.customerCity}, {result.order.customerState} -{" "}
                    {result.order.customerPincode}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Total Paid / Payable</p>
                  <p className="font-bold text-slate-900">
                    ₹{result.order.totalInr.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Payment Method</p>
                  <p className="font-medium text-slate-900 uppercase">
                    {result.order.paymentMethod}
                  </p>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 border-t border-slate-100 pt-3">
                {result.order.items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex justify-between py-2 text-xs text-slate-700"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ₹{(item.priceInr * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.shipment && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">
                      Tracking ID (AWB)
                    </p>
                    <p className="text-base font-bold font-mono text-slate-900">
                      {result.shipment.waybill}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
                    {result.shipment.status}
                  </span>
                  <a
                    href={result.shipment.trackingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900"
                  >
                    Track Courier
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-6 text-xs text-slate-600">
                <div>
                  <span className="text-slate-400">Origin PIN:</span>{" "}
                  <span className="font-semibold text-slate-800">
                    {result.shipment.originPin}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Destination PIN:</span>{" "}
                  <span className="font-semibold text-slate-800">
                    {result.shipment.destinationPin}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Estimated Delivery:</span>{" "}
                  <span className="font-semibold text-emerald-700">
                    {result.shipment.estimatedDelivery}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {result.shipment.scans.map((scan, idx) => (
                  <div key={`${scan.timestamp}-${idx}`} className="flex gap-3">
                    <div className="mt-0.5 flex flex-col items-center">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      {idx < result.shipment!.scans.length - 1 && (
                        <div className="mt-1 h-full w-px bg-slate-200" />
                      )}
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {scan.status}
                      </p>
                      <p className="text-xs text-slate-600">
                        {scan.location} •{" "}
                        {new Date(scan.timestamp).toLocaleString("en-IN")}
                      </p>
                      {scan.instructions && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          {scan.instructions}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="text-center">
            <Link
              href="/"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Continue Shopping →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="py-16 text-center text-sm text-slate-500">
          Loading tracking details...
        </div>
      }
    >
      <TrackContent />
    </Suspense>
  );
}
