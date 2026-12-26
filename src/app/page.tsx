"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Search,
  ShoppingCart,
  Sparkles,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { PRODUCTS, type Product } from "@/lib/catalog";
import { trackStoreEvent } from "@/lib/track-client";

type SelectedCollection =
  | "All"
  | "Ginger Garlic Paste"
  | "Karam Podi"
  | "Millet Laddus";

const FEATURED_COLLECTIONS = [
  {
    id: "ggp",
    category: "Ginger Garlic Paste" as const,
    title: "Ginger Garlic Paste",
    subtitle: "Fresh Pouch & Jars",
    logoSrc: "/products/ggp-500g-bottle.jpg",
    badge: "Bestseller",
  },
  {
    id: "podi",
    category: "Karam Podi" as const,
    title: "Karam Podi",
    subtitle: "Authentic Karam Podi",
    logoSrc: "/products/karvepaaku-podi.jpg",
    badge: "Free TG/AP",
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

const KITCHEN_VIDEOS = [
  { src: "/videos/video-1.mp4", label: "Fresh Batch" },
  { src: "/videos/video-2.mp4", label: "Homemade Prep" },
  { src: "/videos/video-3.mp4", label: "Pure Spices" },
  { src: "/videos/video-4.mp4", label: "Small Batch" },
  { src: "/videos/video-5.mp4", label: "Hygienic Packing" },
  { src: "/videos/video-6.mp4", label: "Rajitha's Kitchen" },
  { src: "/videos/video-7.mp4", label: "Kitchen Craft" },
  { src: "/videos/video-8.mp4", label: "Pure Ingredients" },
  { src: "/videos/video-9.mp4", label: "Fresh Grinding" },
  { src: "/videos/video-10.mp4", label: "Authentic Taste" },
] as const;

export default function HomePage() {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCollection>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    trackStoreEvent("page_view", "home");
  }, []);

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
      {/* Three Round Collection Logos */}
      <section className="border-b border-emerald-100 bg-gradient-to-b from-emerald-50/70 to-white">
        <div className="mx-auto max-w-4xl px-3 sm:px-6 py-3.5 sm:py-6">
          <h1 className="sr-only">
            Rajitha&apos;s Kitchen — Homemade Ginger Garlic Paste, Karam Podi &amp; Millet Laddus
          </h1>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-8">
            {FEATURED_COLLECTIONS.map((col) => {
              const isSelected = selectedCategory === col.category;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => {
                    const next = isSelected ? "All" : col.category;
                    setSelectedCategory(next);
                    trackStoreEvent("category_click", col.title);
                  }}
                  className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <div
                    className={`relative h-20 w-20 sm:h-28 sm:w-28 overflow-hidden rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 ${
                      isSelected
                        ? "ring-4 ring-emerald-700 ring-offset-2 shadow-md"
                        : "ring-2 ring-emerald-200 hover:ring-emerald-500 shadow-xs"
                    } ${col.logoSrc ? "bg-white" : "bg-emerald-50"}`}
                  >
                    {col.logoSrc ? (
                      <img
                        src={col.logoSrc}
                        alt={col.title}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <Sparkles className="h-8 w-8 sm:h-11 sm:w-11 text-emerald-700" />
                    )}
                  </div>

                  <span
                    className={`mt-2 rounded-full px-2 py-0.5 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${
                      isSelected
                        ? "bg-emerald-800 text-white"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    }`}
                  >
                    {col.badge}
                  </span>

                  <h2 className="mt-1 text-[11px] sm:text-sm font-extrabold tracking-tight text-emerald-950 leading-tight">
                    {col.title}
                  </h2>
                  <p className="mt-0.5 text-[9px] sm:text-xs text-emerald-800/70 line-clamp-1">
                    {col.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Small Horizontal Left-to-Right Kitchen Videos */}
      <section
        aria-label="Rajitha's Kitchen preparation videos"
        className="border-b border-emerald-100 bg-white py-3 sm:py-4 overflow-hidden touch-pan-y"
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 mb-2 flex items-center justify-between">
          <p className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Freshly Made in Our Hyderabad Kitchen
          </p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="flex w-max items-center gap-2.5 sm:gap-4 px-4 animate-marquee-ltr hover:[animation-play-state:paused]">
            {[...KITCHEN_VIDEOS, ...KITCHEN_VIDEOS].map((video, idx) => (
              <KitchenVideoCard
                key={`kitchen-video-${idx}`}
                src={video.src}
                label={video.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-3.5 py-4 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-3.5 sm:mb-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm sm:text-lg font-extrabold tracking-tight text-emerald-950">
              {selectedCategory === "All"
                ? "All Homemade Products"
                : selectedCategory}
            </h2>
            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
              >
                Show All
              </button>
            )}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search podis, pastes, spices..."
              className="w-full rounded-xl border border-emerald-200 bg-white py-2 pl-9 pr-4 text-xs sm:text-sm text-emerald-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-6 lg:grid-cols-4">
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
        className="border-t border-emerald-100 bg-emerald-50/40 py-8 sm:py-10 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1">
          <div>
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-emerald-700">
              Verified Customer Love
            </span>
            <h2 className="mt-1 text-lg sm:text-2xl font-extrabold tracking-tight text-emerald-950">
              Real WhatsApp Reviews from Our Customers
            </h2>
          </div>
          <span className="text-[11px] sm:text-xs font-medium text-emerald-800/70">
            Hover or swipe to pause &amp; read
          </span>
        </div>

        <div className="relative w-full overflow-hidden touch-pan-y">
          <div className="flex w-max items-center gap-3 sm:gap-4 px-4 animate-marquee-ltr hover:[animation-play-state:paused]">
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

function KitchenVideoCard({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // Ensure muted/playsInline attributes & properties are set for iOS/Android autoplay
    el.defaultMuted = true;
    el.muted = true;
    el.playsInline = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");
    el.play().catch(() => {});

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      onClick={() => {
        const el = videoRef.current;
        if (!el) return;
        if (el.paused) {
          el.muted = true;
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      }}
      className="relative w-24 sm:w-32 shrink-0 overflow-hidden rounded-xl border border-emerald-200 bg-emerald-950 shadow-xs aspect-[9/16] cursor-pointer"
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        className="h-full w-full object-cover"
      />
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
  const packType = product.name.toLowerCase().includes("bottle")
    ? "Bottle"
    : "Pouch";

  function handleAddClick() {
    onAdd();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-emerald-50/30 border-b border-emerald-100">
        {/* Bold Weight Pill on Top-Left */}
        <span className="absolute left-2 top-2 sm:left-2.5 sm:top-2.5 z-10 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] sm:text-xs font-extrabold text-slate-900 border border-neutral-200 shadow-xs">
          {product.weightGrams >= 1000
            ? `${product.weightGrams / 1000} kg`
            : `${product.weightGrams}g`}
        </span>

        {/* Standard Indian 100% Veg Mark */}
        <span
          title="100% Vegetarian"
          className="absolute right-2 top-2 sm:right-2.5 sm:top-2.5 z-10 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-xs border-2 border-emerald-700 bg-white/95 shadow-xs"
        >
          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-700" />
        </span>

        <Link
          href={`/products/${product.slug}`}
          onClick={() => trackStoreEvent("product_click", product.name)}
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

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Product Title */}
        <h2 className="text-[13px] sm:text-[15px] font-bold leading-snug text-slate-900 line-clamp-2">
          <Link
            href={`/products/${product.slug}`}
            onClick={() => trackStoreEvent("product_click", product.name)}
            className="hover:text-emerald-700 transition-colors"
          >
            {product.name}
          </Link>
        </h2>

        {/* Free Shipping + Price + Pouch/Bottle Tag */}
        <div className="mt-auto pt-3 space-y-2">
          {isFreeDelivery && (
            <p className="inline-flex max-w-full items-center gap-1 text-[10px] sm:text-xs font-semibold text-emerald-700 whitespace-nowrap truncate">
              <Truck className="h-3.5 w-3.5 shrink-0" />
              <span>Free Shipping • TG/AP</span>
            </p>
          )}
          <div className="flex items-center justify-between gap-2">
            <span className="text-base sm:text-xl font-extrabold text-slate-900">
              {product.priceInr.toLocaleString("en-IN")}
            </span>
            <span className="shrink-0 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-slate-700">
              {packType}
            </span>
          </div>
        </div>

        {/* High-Converting CTA */}
        <button
          type="button"
          onClick={() => {
            trackStoreEvent("add_to_cart", product.name);
            handleAddClick();
          }}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 sm:px-3 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-white transition-colors cursor-pointer active:scale-[0.98] ${
            justAdded
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-emerald-700 hover:bg-emerald-800"
          }`}
        >
          <ShoppingCart className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
          <span className="truncate">
            {justAdded ? "Added to Cart ✓" : "Add to Cart"}
          </span>
        </button>
      </div>
    </div>
  );
}
