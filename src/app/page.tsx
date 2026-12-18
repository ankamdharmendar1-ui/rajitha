"use client";

import Link from "next/link";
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
    id: "natural",
    label: "✓ Pure Natural",
    message: "100% pure natural ingredients — zero artificial preservatives",
    pillClass: "text-blue-700 border-blue-200 ring-blue-400",
    glowClass: "from-sky-200/70 via-blue-100/60 to-indigo-200/60",
    posClass: "left-0 top-7 sm:left-auto sm:right-0 sm:top-10 animate-sparkle-2",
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
      {/* Compact Editorial Hero Banner */}
      <section className="border-b border-neutral-200 bg-gradient-to-br from-neutral-50 via-white to-stone-100/70 text-neutral-950 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pt-4 pb-0 sm:px-6 sm:py-6 lg:px-8">
          <div className="grid grid-cols-12 items-stretch gap-2 sm:gap-6">
            <div className="col-span-7 sm:col-span-8 pb-4 sm:pb-0 flex flex-col justify-center">
              <span className="inline-block text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-emerald-700 mb-1">
                Authentic Andhra Homemade Kitchen
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
                Rajitha&apos;s Kitchen — Homemade Podi &amp; Pastes
              </h1>
              <p className="mt-1.5 sm:mt-2 max-w-2xl text-xs text-neutral-600 sm:text-sm">
                Authentic Karvepaaku, Munagaku &amp; Avisala Karam Podi, pure
                Ginger Garlic Paste &amp; fresh Spice Powders. Pay securely with{" "}
                <span className="font-semibold text-neutral-950">Razorpay</span>.
              </p>

              <div className="mt-2.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs text-neutral-800">
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 border border-emerald-200 font-semibold text-emerald-800">
                  <Lock className="h-3 w-3 shrink-0" />
                  100% Homemade
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 border border-neutral-200 font-medium">
                  <CreditCard className="h-3.5 w-3.5 text-neutral-900 shrink-0" />
                  Free Delivery (TS &amp; AP)
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 border border-neutral-200 font-medium text-neutral-700">
                  FSSAI: 23626010000212
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 border border-neutral-200 font-medium">
                  <Truck className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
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
                  className="relative z-10 h-full max-h-56 sm:max-h-52 lg:max-h-60 w-full object-contain object-bottom scale-[1.2] origin-bottom sm:scale-100 drop-shadow-lg animate-hero-float cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-95"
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

      {/* Horizontal Left-to-Right Product Showcase Strip */}
      <section
        aria-label="Featured products showcase"
        className="border-b border-neutral-200 bg-white py-4 sm:py-5 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-3 flex items-center justify-between">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-neutral-900">
            Fresh Batches • Explore All Products
          </span>
          <span className="text-[10px] sm:text-xs font-medium text-neutral-500">
            Tap any pack to view details
          </span>
        </div>

        <div className="relative w-full overflow-x-auto no-scrollbar">
          <div className="flex w-max gap-3 sm:gap-4 px-4 animate-marquee-ltr hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {[...PRODUCTS, ...PRODUCTS].map((product, idx) => (
              <Link
                key={`${product.id}-marquee-${idx}`}
                href={`/products/${product.slug}`}
                className="group/slide flex w-36 sm:w-44 shrink-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all hover:border-neutral-900 hover:shadow-sm"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-50">
                  <img
                    src={product.imageUrl}
                    alt={product.seoTitle}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover/slide:scale-105"
                  />
                  <span className="absolute right-1.5 bottom-1.5 rounded bg-neutral-950/90 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {product.weightGrams >= 1000
                      ? `${product.weightGrams / 1000} kg`
                      : `${product.weightGrams}g`}
                  </span>
                </div>
                <div className="p-2 sm:p-2.5">
                  <p className="text-[11px] sm:text-xs font-semibold text-neutral-900 truncate">
                    {product.name}
                  </p>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="text-xs sm:text-sm font-bold text-neutral-950">
                      ₹{product.priceInr}
                    </span>
                    {product.compareAtInr && (
                      <span className="text-[10px] text-neutral-400 line-through">
                        ₹{product.compareAtInr}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog Controls */}
      <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? "bg-neutral-950 text-white shadow-xs"
                    : "bg-white text-neutral-700 border border-neutral-300 hover:border-neutral-900"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="hidden sm:block relative w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search podis, pastes, spices..."
              className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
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
  const [justAdded, setJustAdded] = useState(false);
  const isFreeDelivery = product.badge === "Free Delivery";
  const savingsInr = product.compareAtInr
    ? product.compareAtInr - product.priceInr
    : 0;
  const discountPct =
    product.compareAtInr && savingsInr > 0
      ? Math.round((savingsInr / product.compareAtInr) * 100)
      : null;

  function handleAddClick() {
    onAdd();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-emerald-200 bg-white transition-all hover:-translate-y-0.5 hover:border-neutral-900 hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-50 border-b border-neutral-100">
        {product.badge && (
          <span
            className={`absolute left-1.5 top-1.5 sm:left-2.5 sm:top-2.5 z-10 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 sm:px-2 sm:py-1 text-[9px] sm:text-[11px] font-bold uppercase tracking-wide shadow-sm ${
              isFreeDelivery
                ? "bg-red-600 text-white"
                : "bg-emerald-700 text-white"
            }`}
          >
            {isFreeDelivery && <Truck className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0" />}
            {product.badge}
          </span>
        )}

        {/* Standard Indian 100% Veg Mark */}
        <span
          title="100% Vegetarian"
          className="absolute right-1.5 top-1.5 sm:right-2.5 sm:top-2.5 z-10 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-xs border-2 border-emerald-700 bg-white/95 shadow-xs"
        >
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-700" />
        </span>

        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
        >
          <img
            src={product.imageUrl}
            alt={product.seoTitle}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        {/* Category + Bold Weight Pill */}
        <div className="flex items-center justify-between gap-1">
          <span className="text-[10px] sm:text-xs font-semibold text-emerald-700 truncate">
            {product.category}
          </span>
          <span className="shrink-0 rounded-md bg-red-600 px-1.5 py-0.5 sm:px-2 text-[11px] sm:text-xs font-bold text-white shadow-xs">
            {product.weightGrams >= 1000
              ? `${product.weightGrams / 1000} kg`
              : `${product.weightGrams}g`}
          </span>
        </div>

        {/* Truthful FSSAI & Fresh Batch Line */}
        <div className="mt-1 flex items-center gap-1 text-[10px] sm:text-xs text-slate-600">
          <span className="font-semibold text-emerald-700">✓ FSSAI Certified</span>
          <span className="text-slate-300">•</span>
          <span className="truncate text-slate-500">Fresh Hyderabad Batch</span>
        </div>

        {/* Product Title */}
        <h2 className="mt-1 text-xs sm:text-[15px] font-bold leading-snug text-slate-900 line-clamp-2">
          <Link
            href={`/products/${product.slug}`}
            className="hover:text-blue-700 transition-colors"
          >
            {product.name}
          </Link>
        </h2>

        {/* Single-Line Homemade Trust Pill */}
        <div className="mt-1.5">
          <span className="inline-flex max-w-full items-center rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[9px] sm:text-[11px] font-medium text-emerald-800 whitespace-nowrap truncate">
            ✓ 100% Homemade • No Preservatives
          </span>
        </div>

        {/* Price + MRP + Save */}
        <div className="mt-auto pt-2.5 flex flex-wrap items-baseline gap-1 sm:gap-1.5">
          <span className="text-base sm:text-xl font-extrabold text-slate-900">
            ₹{product.priceInr.toLocaleString("en-IN")}
          </span>
          {product.compareAtInr && (
            <span className="text-[10px] sm:text-xs text-slate-400 line-through">
              ₹{product.compareAtInr.toLocaleString("en-IN")}
            </span>
          )}
          {discountPct && savingsInr > 0 && (
            <span className="text-[10px] sm:text-xs font-bold text-red-700">
              Save ₹{savingsInr} ({discountPct}% OFF)
            </span>
          )}
        </div>

        {/* High-Converting CTA */}
        <button
          type="button"
          onClick={handleAddClick}
          className={`mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg px-2.5 py-2.5 sm:px-3 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-white transition-colors cursor-pointer active:scale-[0.98] ${
            justAdded
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-neutral-950 hover:bg-neutral-800"
          }`}
        >
          <ShoppingCart className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
          <span className="truncate">
            {justAdded
              ? "Added to Cart ✓"
              : isFreeDelivery
              ? "Add to Cart • Free Delivery"
              : "Add to Cart"}
          </span>
        </button>
      </div>
    </div>
  );
}
