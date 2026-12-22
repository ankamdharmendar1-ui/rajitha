"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  IndianRupee,
  MousePointerClick,
  Package,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Zap,
} from "lucide-react";

interface MetricsPayload {
  razorpayConnected: boolean;
  kpis: {
    totalRevenueInr: number;
    paidOrdersCount: number;
    totalAttemptsCount: number;
    avgOrderValueInr: number;
    manifestedCount: number;
    pageViews: {
      last60m: number;
      today: number;
      yesterday: number;
      last7d: number;
    };
    totalProductClicks: number;
    totalClicks: number;
    addToCartCount: number;
    buyNowCount: number;
    checkoutStartCount: number;
  };
  dailySales: Array<{ date: string; revenue: number; orders: number }>;
  topProducts: Array<{ name: string; qty: number; revenue: number }>;
  methodCounts: Record<string, number>;
  stateCounts: Record<string, number>;
  categoryClicks: Record<string, number>;
  productClicks: Record<string, number>;
  recentEvents: Array<{ type: string; label: string; timestamp: string }>;
  recentOrders: Array<{
    orderId: string;
    razorpayOrderId: string;
    amountInr: number;
    status: string;
    createdAt: string;
    customerName: string;
    customerPhone: string;
    city: string;
    state: string;
    pincode: string;
    method: string;
    waybill: string;
    fulfilled: boolean;
  }>;
  generatedAt: string;
}

export function AdminDashboardClient({ adminKey }: { adminKey: string }) {
  const [data, setData] = useState<MetricsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [countdown, setCountdown] = useState(10);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "paid" | "created">(
    "all"
  );

  const loadMetrics = useCallback(
    async (silent = false) => {
      if (silent) setRefreshing(true);
      else setLoading(true);
      try {
        const res = await fetch(
          `/api/admin/metrics?key=${encodeURIComponent(adminKey)}`,
          { cache: "no-store" }
        );
        if (res.ok) {
          const json = (await res.json()) as MetricsPayload;
          setData(json);
          setCountdown(10);
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [adminKey]
  );

  useEffect(() => {
    queueMicrotask(() => {
      void loadMetrics(false);
    });
  }, [loadMetrics]);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          void loadMetrics(true);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [autoRefresh, loadMetrics]);

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-emerald-50 flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-cyan-200/80 bg-white/90 px-8 py-10 shadow-xl">
          <div className="h-10 w-10 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin" />
          <p className="text-sm font-bold tracking-wider uppercase text-cyan-900">
            Loading Command Telemetry...
          </p>
        </div>
      </div>
    );
  }

  const maxDailyRevenue = Math.max(
    1,
    ...data.dailySales.map((d) => d.revenue)
  );
  const checkoutConversion =
    data.kpis.totalAttemptsCount > 0
      ? Math.round(
          (data.kpis.paidOrdersCount / data.kpis.totalAttemptsCount) * 100
        )
      : 0;

  const filteredOrders = data.recentOrders.filter((ord) => {
    const matchesStatus =
      statusFilter === "all" || ord.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ord.orderId.toLowerCase().includes(q) ||
      ord.customerName.toLowerCase().includes(q) ||
      ord.customerPhone.toLowerCase().includes(q) ||
      ord.city.toLowerCase().includes(q) ||
      ord.state.toLowerCase().includes(q) ||
      ord.waybill.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const topClickedProducts = Object.entries(data.productClicks)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const funnelSteps = [
    {
      label: "Page Views (7d)",
      val: data.kpis.pageViews.last7d,
      color: "from-cyan-500 to-sky-400",
    },
    {
      label: "Product Clicks",
      val: data.kpis.totalProductClicks,
      color: "from-teal-500 to-emerald-400",
    },
    {
      label: "Add to Cart Clicks",
      val: data.kpis.addToCartCount,
      color: "from-emerald-500 to-green-400",
    },
    {
      label: "Buy Now Clicks",
      val: data.kpis.buyNowCount,
      color: "from-amber-500 to-orange-400",
    },
    {
      label: "Checkout Initiated",
      val: data.kpis.checkoutStartCount,
      color: "from-indigo-500 to-violet-400",
    },
    {
      label: "Paid Orders (Razorpay)",
      val: data.kpis.paidOrdersCount,
      color: "from-emerald-600 to-lime-500",
    },
  ];
  const funnelPeak = Math.max(1, ...funnelSteps.map((s) => s.val));

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-cyan-100/70 via-white to-emerald-50/80 text-slate-900">
      {/* Top Futuristic Command Bar */}
      <div className="border-b border-cyan-200/70 bg-white/90 sticky top-0 z-30">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 text-white shadow-md shadow-cyan-500/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-slate-950">
                  Rajitha&apos;s Kitchen • Command Deck
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 border border-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live
                </span>
              </div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-600" />
                Private Owner Access • Synced{" "}
                {new Date(data.generatedAt).toLocaleTimeString("en-IN")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRefresh((v) => !v)}
              className={`rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                autoRefresh
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              {autoRefresh ? `Auto • ${countdown}s` : "Auto Off"}
            </button>

            <button
              type="button"
              onClick={() => loadMetrics(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-cyan-500/20 hover:from-cyan-700 hover:to-emerald-700 transition-all cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              {refreshing ? "Syncing..." : "Refresh Now"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Page Views Time-Window Bar (60m / Today / Yesterday / 1 Week) */}
        <div className="rounded-3xl border border-cyan-200/80 bg-white/95 p-4 sm:p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-cyan-900 flex items-center gap-2">
              <Eye className="h-4 w-4 text-cyan-600" />
              Page Views Telemetry (IST)
            </h2>
            <span className="text-[11px] text-slate-500">
              Live views on active edge worker
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {
                label: "Last 60 Minutes",
                value: data.kpis.pageViews.last60m,
                badge: "Real-Time",
                cls: "border-cyan-200 bg-cyan-50/70 text-cyan-900",
              },
              {
                label: "Today (IST)",
                value: data.kpis.pageViews.today,
                badge: "24h",
                cls: "border-emerald-200 bg-emerald-50/70 text-emerald-900",
              },
              {
                label: "Yesterday (IST)",
                value: data.kpis.pageViews.yesterday,
                badge: "Prev Day",
                cls: "border-indigo-200 bg-indigo-50/70 text-indigo-900",
              },
              {
                label: "Last 1 Week (7 Days)",
                value: data.kpis.pageViews.last7d,
                badge: "7D",
                cls: "border-teal-200 bg-teal-50/70 text-teal-900",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border p-3.5 ${item.cls}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold opacity-80">
                    {item.label}
                  </span>
                  <span className="rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-2xl sm:text-3xl font-black">
                  {item.value.toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bright Futuristic Sales & Clicks KPI Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
          <div className="rounded-2xl border border-emerald-200 bg-white/95 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Total Revenue
              </span>
              <span className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
                <IndianRupee className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-black text-slate-950">
              ₹{data.kpis.totalRevenueInr.toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-[11px] text-slate-500 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-emerald-600" />
              Avg Order ₹{data.kpis.avgOrderValueInr.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-200 bg-white/95 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-700">
                Paid Orders
              </span>
              <span className="rounded-xl bg-cyan-100 p-2 text-cyan-700">
                <ShoppingBag className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-black text-slate-950">
              {data.kpis.paidOrdersCount}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              {checkoutConversion}% of {data.kpis.totalAttemptsCount} Razorpay orders
            </p>
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-white/95 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                Delhivery Created
              </span>
              <span className="rounded-xl bg-indigo-100 p-2 text-indigo-700">
                <Truck className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-black text-slate-950">
              {data.kpis.manifestedCount}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              of {data.kpis.paidOrdersCount} paid orders synced
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-white/95 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                Product Clicks
              </span>
              <span className="rounded-xl bg-amber-100 p-2 text-amber-700">
                <Package className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-black text-slate-950">
              {data.kpis.totalProductClicks}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              SKU detail views &amp; card taps
            </p>
          </div>

          <div className="col-span-2 lg:col-span-1 rounded-2xl border border-teal-200 bg-white/95 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                Total Clicks (7d)
              </span>
              <span className="rounded-xl bg-teal-100 p-2 text-teal-700">
                <MousePointerClick className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-black text-slate-950">
              {data.kpis.totalClicks}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              {data.kpis.addToCartCount} Cart • {data.kpis.buyNowCount} Buy Now
            </p>
          </div>
        </div>

        {/* 7-Day Revenue Pulse + Accurate Buyer Click Funnel */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl border border-cyan-200/80 bg-white/95 p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-slate-950 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-cyan-600" />
                  7-Day Revenue Pulse (IST • Razorpay Live)
                </h2>
                <p className="text-xs text-slate-500">
                  Real captured sales per day in India Standard Time
                </p>
              </div>
              <span className="rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-bold text-cyan-800 border border-cyan-200">
                {data.razorpayConnected ? "Razorpay Connected" : "Offline"}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-44 pt-4">
              {data.dailySales.map((day) => {
                const heightPct =
                  day.revenue > 0
                    ? Math.max(8, Math.round((day.revenue / maxDailyRevenue) * 100))
                    : 0;
                return (
                  <div
                    key={day.date}
                    className="flex flex-col items-center gap-1.5 h-full justify-end"
                  >
                    <span className="text-[10px] font-bold text-slate-700">
                      {day.revenue > 0 ? `₹${day.revenue}` : "0"}
                    </span>
                    <div className="w-full max-w-[44px] h-28 rounded-xl bg-cyan-50 border border-cyan-100 flex items-end overflow-hidden p-0.5">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="w-full rounded-lg transition-all duration-500 bg-gradient-to-t from-cyan-500 via-teal-400 to-emerald-400"
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500">
                      {day.date}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Accurate Buyer Clicks & Conversion Funnel */}
          <div className="lg:col-span-5 rounded-3xl border border-emerald-200/80 bg-white/95 p-5 sm:p-6 shadow-sm">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-950 flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500" />
              Buyer Clicks &amp; Funnel
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Exact counts &amp; relative step percentage (zero random data)
            </p>

            <div className="space-y-3">
              {funnelSteps.map((step) => {
                const pct =
                  step.val > 0
                    ? Math.min(100, Math.round((step.val / funnelPeak) * 100))
                    : 0;
                return (
                  <div key={step.label}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-700">{step.label}</span>
                      <span className="font-bold text-slate-950">
                        {step.val} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full bg-gradient-to-r ${step.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Products + Payment Methods + Product Clicks & Live Activity */}
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-emerald-200/80 bg-white/95 p-5 shadow-sm">
            <h2 className="text-sm font-extrabold text-slate-950 flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-emerald-600" />
              Top Selling SKUs
            </h2>
            {data.topProducts.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                No SKU-tagged paid orders in this window yet.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {data.topProducts.map((p) => (
                  <li
                    key={p.name}
                    className="flex items-center justify-between rounded-xl bg-emerald-50/70 px-3 py-2 text-xs border border-emerald-100"
                  >
                    <span className="font-semibold text-slate-900 truncate pr-2">
                      {p.name}
                    </span>
                    <span className="shrink-0 font-bold text-emerald-800">
                      {p.qty}x • ₹{p.revenue.toLocaleString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-3xl border border-indigo-200/80 bg-white/95 p-5 shadow-sm space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-slate-950 flex items-center gap-2 mb-3">
                <CreditCard className="h-4 w-4 text-indigo-600" />
                Payment Methods
              </h2>
              <div className="flex flex-wrap gap-2">
                {Object.keys(data.methodCounts).length === 0 ? (
                  <span className="text-xs text-slate-400">No captured payments yet</span>
                ) : (
                  Object.entries(data.methodCounts).map(([method, count]) => (
                    <span
                      key={method}
                      className="rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-bold text-indigo-900"
                    >
                      {method}: {count}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Orders by State
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(data.stateCounts)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 8)
                  .map(([state, count]) => (
                    <span
                      key={state}
                      className="rounded-lg bg-cyan-50 border border-cyan-200 px-2.5 py-1 text-[11px] font-semibold text-cyan-900"
                    >
                      {state}: {count}
                    </span>
                  ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-amber-200/80 bg-white/95 p-5 shadow-sm">
            <h2 className="text-sm font-extrabold text-slate-950 flex items-center gap-2 mb-3">
              <Activity className="h-4 w-4 text-amber-600" />
              Top Clicked Products &amp; Activity
            </h2>
            {topClickedProducts.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-1.5">
                {topClickedProducts.map(([name, count]) => (
                  <span
                    key={name}
                    className="rounded-lg bg-amber-50 border border-amber-200 px-2 py-1 text-[10px] font-bold text-amber-900"
                  >
                    {name}: {count} clicks
                  </span>
                ))}
              </div>
            )}
            <ul className="space-y-1.5 max-h-44 overflow-y-auto">
              {data.recentEvents.length === 0 ? (
                <li className="text-xs text-slate-400 py-4 text-center">
                  Waiting for live visitor events...
                </li>
              ) : (
                data.recentEvents.map((ev, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between text-[11px] text-slate-600 border-b border-slate-100 pb-1"
                  >
                    <span className="truncate font-medium">
                      <span className="font-bold text-cyan-700 uppercase">
                        {ev.type.replaceAll("_", " ")}
                      </span>{" "}
                      • {ev.label}
                    </span>
                    <span className="shrink-0 text-[10px] text-slate-400 ml-2">
                      {new Date(ev.timestamp).toLocaleTimeString("en-IN", {
                        timeZone: "Asia/Kolkata",
                      })}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        {/* Live Orders Table */}
        <div className="rounded-3xl border border-cyan-200/80 bg-white/95 p-5 sm:p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-950">
                Recent Orders &amp; Delhivery Status
              </h2>
              <p className="text-xs text-slate-500">
                Live synced from Razorpay Orders API
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search order, phone, AWB..."
                  className="rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs focus:border-cyan-600 focus:outline-none"
                />
              </div>

              {(["all", "paid", "created"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                    statusFilter === st
                      ? "bg-slate-950 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-3">Order ID</th>
                  <th className="py-2.5 pr-3">Customer</th>
                  <th className="py-2.5 pr-3">Location</th>
                  <th className="py-2.5 pr-3">Amount</th>
                  <th className="py-2.5 pr-3">Payment</th>
                  <th className="py-2.5 pr-3">Delhivery AWB</th>
                  <th className="py-2.5">Time (IST)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((ord) => (
                  <tr key={ord.razorpayOrderId} className="hover:bg-cyan-50/40">
                    <td className="py-3 pr-3 font-mono font-bold text-slate-900">
                      {ord.orderId}
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-slate-900">
                        {ord.customerName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {ord.customerPhone}
                      </p>
                    </td>
                    <td className="py-3 pr-3 text-slate-600">
                      {ord.city}, {ord.state} ({ord.pincode})
                    </td>
                    <td className="py-3 pr-3 font-extrabold text-slate-950">
                      ₹{ord.amountInr.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          ord.status === "paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {ord.status === "paid" ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {ord.status} • {ord.method}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-mono text-[11px]">
                      {ord.waybill !== "—" &&
                      !ord.waybill.startsWith("MANUAL_CHECK") ? (
                        <a
                          href={`https://www.delhivery.com/track/package/${encodeURIComponent(
                            ord.waybill
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-cyan-700 hover:underline"
                        >
                          {ord.waybill}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-slate-500">{ord.waybill}</span>
                      )}
                    </td>
                    <td className="py-3 text-[11px] text-slate-500 whitespace-nowrap">
                      {new Date(ord.createdAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: "Asia/Kolkata",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
