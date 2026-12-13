"use client";

import { useEffect, useState } from "react";
import {
  CreditCard,
  Lock,
  Search,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { PRODUCTS, type Product } from "@/lib/catalog";

const CATEGORIES = [
  "All",
  "Karam Podi",
  "Ginger Garlic Paste",
  "Spice Powders",
] as const;

const QUALITY_HIGHLIGHTS = [
  {
    id: "fresh",
    label: "🌿 Fresh",
    message: "Freshly ground & packed in small batches in Hyderabad",
    pillClass: "text-emerald-700 border-emerald-200 ring-emerald-400",
    glowClass: "from-emerald-200/70 via-teal-100/60 to-sky-200/60",
    posClass: "left-0 top-1 sm:top-2 animate-sparkle-1",
  },
  {
    id: "chemicals",
    label: "✓ No Chemicals",
    message: "100% pure ingredients — zero artificial preservatives",
    pillClass: "text-blue-700 border-blue-200 ring-blue-400",
    glowClass: "from-sky-200/70 via-blue-100/60 to-indigo-200/60",
    posClass: "right-0 top-8 sm:top-10 animate-sparkle-2",
  },
  {
    id: "homemade",
    label: "✨ Homemade",
    message: "Authentic traditional family recipes made with care",
    pillClass: "text-amber-700 border-amber-200 ring-amber-400",
    glowClass: "from-amber-200/70 via-yellow-100/60 to-emerald-200/60",
    posClass: "left-0 bottom-9 sm:bottom-11 animate-sparkle-2",
  },
  {
    id: "colours",
    label: "✓ No Colours",
    message: "Natural vibrant colour from pure spices — zero dyes",
    pillClass: "text-rose-700 border-rose-200 ring-rose-400",
    glowClass: "from-rose-200/60 via-amber-100/60 to-emerald-200/60",
    posClass: "right-0 bottom-1.5 sm:bottom-3 animate-sparkle-1",
  },
] as const;

export default function HomePage() {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeHighlightIdx, setActiveHighlightIdx] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    if (userInteracted) return;
    const timer = setInterval(() => {
      setActiveHighlightIdx((prev) => (prev + 1) % QUALITY_HIGHLIGHTS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [userInteracted]);

  const activeHighlight = QUALITY_HIGHLIGHTS[activeHighlightIdx];

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      {/* Compact Hero Banner */}
      <section className="border-b border-slate-100 bg-gradient-to-br from-white via-sky-50/70 to-indigo-50/50 text-slate-900 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pt-4 pb-0 sm:px-6 sm:py-6 lg:px-8">
          <div className="grid grid-cols-12 items-stretch gap-2 sm:gap-6">
            <div className="col-span-7 sm:col-span-8 pb-4 sm:pb-0 flex flex-col justify-center">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                Rajitha&apos;s Kitchen — Homemade Podi &amp; Pastes
              </h1>
              <p className="mt-1.5 sm:mt-2 max-w-2xl text-xs text-slate-600 sm:text-sm">
                Authentic Karvepaaku Karam Podi, Idli Karam Podi, pure Ginger
                Garlic Paste &amp; fresh Spice Powders. Pay securely with{" "}
                <span className="font-semibold text-slate-900">Razorpay</span>.
              </p>

              <div className="mt-2.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs text-slate-700">
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 border border-emerald-200 font-medium text-emerald-700">
                  <Lock className="h-3 w-3 shrink-0" />
                  100% Homemade
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 border border-emerald-200 font-medium text-emerald-700">
                  No Chemicals
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 border border-emerald-200 font-medium text-emerald-700">
                  No Added Colours
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 border border-slate-200 shadow-2xs">
                  <CreditCard className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  Free Prepaid Delivery
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 border border-slate-200 shadow-2xs font-medium text-slate-700">
                  FSSAI: 23626010000212
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 border border-slate-200 shadow-2xs">
                  <Truck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  Dispatched from Hyderabad
                </span>
              </div>
            </div>

            {/* Founder / Homemade Kitchen Hero Image on Right */}
            <div className="col-span-5 sm:col-span-4 flex flex-col items-end justify-end">
              <div className="relative flex items-end justify-center pt-4 w-full max-w-[230px] sm:max-w-[260px]">
                {/* Dynamic glowing aura */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-2 bottom-2 top-4 rounded-full bg-gradient-to-tr ${activeHighlight.glowClass} blur-xl transition-all duration-500`}
                />

                {/* Slow rotating dashed ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 h-32 w-32 sm:h-44 sm:w-44 lg:h-48 lg:w-48 rounded-full border-2 border-dashed border-emerald-400/50 animate-orbit-slow"
                />

                {/* Interactive staggered floating badges (zero overlap on mobile) */}
                {QUALITY_HIGHLIGHTS.map((item, idx) => {
                  const isActive = idx === activeHighlightIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setUserInteracted(true);
                        setActiveHighlightIdx(idx);
                      }}
                      className={`absolute z-20 rounded-full bg-white/95 px-2 py-0.5 text-[9px] sm:text-xs font-semibold shadow-sm border transition-all cursor-pointer active:scale-95 ${
                        item.posClass
                      } ${item.pillClass} ${
                        isActive ? "ring-2 scale-105 shadow-md" : "opacity-90 hover:opacity-100"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}

                <img
                  src="/hero-rajitha.png"
                  alt="Rajitha's Kitchen - Homemade Podi & Pastes"
                  onClick={() => {
                    setUserInteracted(true);
                    setActiveHighlightIdx(
                      (prev) => (prev + 1) % QUALITY_HIGHLIGHTS.length
                    );
                  }}
                  className="relative z-10 h-full max-h-56 sm:max-h-52 lg:max-h-60 w-full object-contain object-bottom drop-shadow-lg animate-hero-float cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                />
              </div>

              {/* Interactive promise caption */}
              <p className="mt-1 mb-2 w-full max-w-[230px] sm:max-w-[260px] text-center text-[10px] sm:text-xs font-medium text-slate-600 min-h-[28px] transition-all">
                {activeHighlight.message}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Controls */}
      <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={() => addItem(product, 1)}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-base font-medium text-slate-900">
              No products match your filter
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search or selecting &ldquo;All&rdquo;
              categories.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: () => void;
}) {
  const discountPct = product.compareAtInr
    ? Math.round(
        ((product.compareAtInr - product.priceInr) / product.compareAtInr) * 100
      )
    : null;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-white border-b border-slate-100">
        {product.badge && (
          <span
            className={`absolute left-2 top-2 sm:left-3 sm:top-3 z-10 rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold shadow-sm ${
              product.badge === "Free Delivery"
                ? "bg-red-600 text-white border border-red-600"
                : "bg-white/95 text-slate-800 border border-slate-200"
            }`}
          >
            {product.badge}
          </span>
        )}
        {discountPct && (
          <span className="absolute right-2 top-2 sm:right-3 sm:top-3 z-10 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-emerald-700 border border-emerald-200 shadow-sm">
            {discountPct}% OFF
          </span>
        )}
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-500">
          <span className="font-medium text-emerald-700 truncate">
            {product.category}
          </span>
          <span className="shrink-0 ml-1 rounded-md bg-red-600 px-2 py-0.5 text-xs sm:text-sm font-bold text-white shadow-xs">
            {product.weightGrams >= 1000
              ? `${product.weightGrams / 1000} kg`
              : `${product.weightGrams}g`}
          </span>
        </div>

        <h2 className="mt-1.5 sm:mt-2 text-sm sm:text-base font-semibold text-slate-900 line-clamp-2 sm:line-clamp-1">
          {product.name}
        </h2>
        <p className="mt-1 sm:mt-1.5 flex-1 text-[11px] sm:text-xs leading-relaxed text-slate-600 line-clamp-2 sm:line-clamp-3">
          {product.description}
        </p>

        <div className="mt-3 sm:mt-4 flex items-baseline gap-1.5 sm:gap-2">
          <span className="text-base sm:text-lg font-bold text-slate-900">
            ₹{product.priceInr.toLocaleString("en-IN")}
          </span>
          {product.compareAtInr && (
            <span className="text-[11px] sm:text-xs text-slate-400 line-through">
              ₹{product.compareAtInr.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="mt-3 sm:mt-4 flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-blue-600 px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
        >
          <ShoppingCart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
