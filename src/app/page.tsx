"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Sparkles,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { PRODUCTS, type Product } from "@/lib/catalog";

const CATEGORIES = [
  "All",
  "Ginger Garlic Paste",
  "Karam Podi",
  "Millet Laddus",
  "Spice Powders",
] as const;

const FEATURED_COLLECTIONS = [
  {
    id: "ggp",
    category: "Ginger Garlic Paste" as const,
    title: "Ginger Garlic Paste",
    subtitle: "Fresh Pouch & Jars",
    logoSrc: "/products/ggp-pouch.jpg",
    badge: "Bestseller",
  },
  {
    id: "podi",
    category: "Karam Podi" as const,
    title: "Karam Podi",
    subtitle: "Authentic Andhra Spice",
    logoSrc: "/products/karvepaaku-podi.jpg",
    badge: "Free Delivery TS/AP",
  },
  {
    id: "laddu",
    category: "Millet Laddus" as const,
    title: "Millet Laddus",
    subtitle: "Healthy Homemade",
    logoSrc: null,
    badge: "Launching Soon",
  },
] as const;

const CUSTOMER_REVIEW_IMAGES = [
  { src: "/reviews/review-1.jpg", alt: "Customer WhatsApp feedback confirming delivery" },
  { src: "/reviews/review-2.jpg", alt: "Customer WhatsApp review praising product quality" },
  { src: "/reviews/review-3.jpg", alt: "Customer photo review of Rajitha's Kitchen Ginger Garlic Paste jar" },
  { src: "/reviews/review-4.jpg", alt: "Customer review praising fresh homemade Ginger Garlic Paste" },
  { src: "/reviews/review-5.jpg", alt: "Customer feedback praising packing and aroma of Allam Vellulli paste" },
  { src: "/reviews/review-6.jpg", alt: "Repeat customer praising fresh Ginger Garlic Paste" },
  { src: "/reviews/review-7.jpg", alt: "Telugu customer WhatsApp review praising Ginger Garlic Paste" },
  { src: "/reviews/review-8.jpg", alt: "Customer review for Rajitha's Kitchen Ginger Garlic Paste" },
  { src: "/reviews/review-9.jpg", alt: "Repeat customer ordering 1kg Ginger Garlic Paste again" },
] as const;

export default function HomePage() {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      (product.category as string) === selectedCategory;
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
      {/* Three Featured Collection Sections with Logos */}
      <section className="border-b border-neutral-200 bg-neutral-50/70">
        <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
          <h1 className="sr-only">
            Rajitha&apos;s Kitchen — Homemade Ginger Garlic Paste, Karam Podi &amp; Millet Laddus
          </h1>
          <div className="grid grid-cols-3 gap-2 sm:gap-5">
            {FEATURED_COLLECTIONS.map((col) => {
              const isSelected = selectedCategory === col.category;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(isSelected ? "All" : col.category)
                  }
                  className={`group flex flex-col items-center text-center rounded-2xl border p-2.5 sm:p-5 transition-all cursor-pointer ${
                    isSelected
                      ? "border-neutral-950 bg-neutral-950 text-white shadow-md"
                      : "border-neutral-200 bg-white text-neutral-950 hover:border-neutral-900 hover:shadow-sm"
                  }`}
                >
                  <div
                    className={`relative h-14 w-14 sm:h-20 sm:w-20 overflow-hidden rounded-full border-2 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                      isSelected
                        ? "border-white/80 bg-neutral-900"
                        : "border-emerald-200 bg-amber-50"
                    }`}
                  >
                    {col.logoSrc ? (
                      <img
                        src={col.logoSrc}
                        alt={col.title}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <Sparkles
                        className={`h-7 w-7 sm:h-9 sm:w-9 ${
                          isSelected ? "text-amber-300" : "text-amber-600"
                        }`}
                      />
                    )}
                  </div>

                  <span
                    className={`mt-2 rounded-full px-2 py-0.5 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider ${
                      isSelected
                        ? "bg-white/15 text-amber-200"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    }`}
                  >
                    {col.badge}
                  </span>

                  <h2 className="mt-1.5 text-[11px] sm:text-base font-extrabold tracking-tight leading-tight">
                    {col.title}
                  </h2>
                  <p
                    className={`mt-0.5 text-[9px] sm:text-xs line-clamp-1 ${
                      isSelected ? "text-neutral-300" : "text-neutral-500"
                    }`}
                  >
                    {col.subtitle}
                  </p>
                </button>
              );
            })}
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
          <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 sm:p-12 text-center">
            {selectedCategory === "Millet Laddus" ? (
              <>
                <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                  Launching Soon
                </span>
                <p className="mt-3 text-base sm:text-lg font-bold text-neutral-950">
                  Homemade Millet Laddus — Fresh Batch Coming Soon!
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-neutral-600">
                  Crafted with pure millets, jaggery &amp; desi ghee. For
                  advance orders, call/WhatsApp{" "}
                  <span className="font-semibold text-neutral-950">
                    +91 9121560613
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className="mt-4 rounded-lg bg-neutral-950 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-neutral-800 cursor-pointer"
                >
                  View All Available Products
                </button>
              </>
            ) : (
              <>
                <p className="text-base font-medium text-slate-900">
                  No products match your filter
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing your search or selecting &ldquo;All&rdquo;
                  categories.
                </p>
              </>
            )}
          </div>
        )}
      </section>

      {/* Customer Reviews — Left-to-Right Horizontal Scroll */}
      <section
        aria-label="Real customer reviews"
        className="border-t border-neutral-200 bg-neutral-50 py-8 sm:py-10 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1">
          <div>
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-emerald-700">
              Verified Customer Love
            </span>
            <h2 className="mt-1 text-lg sm:text-2xl font-extrabold tracking-tight text-neutral-950">
              Real WhatsApp Reviews from Our Customers
            </h2>
          </div>
          <span className="text-[11px] sm:text-xs font-medium text-neutral-500">
            Hover or swipe to pause &amp; read
          </span>
        </div>

        <div className="relative w-full overflow-x-auto no-scrollbar">
          <div className="flex w-max items-center gap-3 sm:gap-4 px-4 animate-marquee-ltr hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {[...CUSTOMER_REVIEW_IMAGES, ...CUSTOMER_REVIEW_IMAGES].map(
              (review, idx) => (
                <div
                  key={`review-${idx}`}
                  className="shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-[#0b141a] shadow-xs"
                >
                  <img
                    src={review.src}
                    alt={review.alt}
                    loading="lazy"
                    className="h-60 sm:h-72 w-auto max-w-[280px] sm:max-w-[340px] object-contain"
                  />
                </div>
              )
            )}
          </div>
        </div>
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
