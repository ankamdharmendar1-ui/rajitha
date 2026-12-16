import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { ProductAddButton } from "@/components/ProductAddButton";
import { getProductBySlug, PRODUCTS } from "@/lib/catalog";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rajithakitchen.store";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: {
      absolute: product.seoTitle,
    },
    description: `${product.description} Order online at ₹${product.priceInr} from Rajitha's Kitchen, Hyderabad. FSSAI certified (23626010000212).`,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.description,
      url: `${SITE_URL}/products/${product.slug}`,
      type: "website",
      images: [
        {
          url: `${SITE_URL}${product.imageUrl}`,
          alt: product.seoTitle,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const isFreeDelivery = product.badge === "Free Delivery";
  const savingsInr = product.compareAtInr
    ? product.compareAtInr - product.priceInr
    : 0;
  const discountPct =
    product.compareAtInr && savingsInr > 0
      ? Math.round((savingsInr / product.compareAtInr) * 100)
      : null;

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.seoTitle,
        sku: product.sku,
        category: product.category,
        description: product.description,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}${product.imageUrl}`,
          caption: product.seoTitle,
        },
        brand: {
          "@type": "Brand",
          name: "Rajitha's Kitchen",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewsCount,
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/products/${product.slug}`,
          priceCurrency: "INR",
          price: product.priceInr,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: {
            "@type": "Organization",
            name: "Rajitha's Kitchen",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Rajitha's Kitchen",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.name,
            item: `${SITE_URL}/products/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all Rajitha&apos;s Kitchen products
      </Link>

      <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Product Image */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {product.badge && (
            <span
              className={`absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wide shadow-sm ${
                isFreeDelivery
                  ? "bg-red-600 text-white"
                  : "bg-emerald-700 text-white"
              }`}
            >
              {isFreeDelivery && <Truck className="h-3.5 w-3.5" />}
              {product.badge}
            </span>
          )}
          <span
            title="100% Vegetarian"
            className="absolute right-3 top-3 z-10 flex h-5 w-5 items-center justify-center rounded-xs border-2 border-emerald-700 bg-white/95"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-700" />
          </span>
          <img
            src={product.imageUrl}
            alt={product.seoTitle}
            className="aspect-[4/5] w-full object-cover object-center"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-700">
              {product.category} • 100% Homemade
            </span>
            <span className="rounded-md bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white">
              {product.weightGrams >= 1000
                ? `${product.weightGrams / 1000} kg`
                : `${product.weightGrams}g`}
            </span>
          </div>

          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
            {product.name}
          </h1>

          <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
            <span className="text-amber-500 font-bold">★</span>
            <span className="font-bold text-slate-900">{product.rating}</span>
            <span>({product.reviewsCount} verified reviews)</span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500">SKU: {product.sku}</span>
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
            <span className="text-3xl font-extrabold text-slate-900">
              ₹{product.priceInr.toLocaleString("en-IN")}
            </span>
            {product.compareAtInr && (
              <span className="text-base text-slate-400 line-through">
                MRP ₹{product.compareAtInr.toLocaleString("en-IN")}
              </span>
            )}
            {discountPct && savingsInr > 0 && (
              <span className="text-sm font-bold text-red-700">
                Save ₹{savingsInr} ({discountPct}% OFF)
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Inclusive of all taxes • Dispatched fresh from Hyderabad
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
            {product.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" /> 100% Homemade
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" /> No Preservatives
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" /> FSSAI: 23626010000212
            </span>
          </div>

          <div className="mt-5 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm font-medium text-amber-950 flex items-center gap-2">
            <Truck className="h-4 w-4 text-amber-700 shrink-0" />
            <span>
              {isFreeDelivery
                ? "Free Delivery to Telangana & Andhra Pradesh (₹50 Bengaluru/TN • ₹100 Rest of India) • Instant Delhivery AWB Tracking"
                : "₹45 Delivery in Telangana & AP (Free with any Podi/Paste) • ₹50 Bengaluru/TN • ₹100 Rest of India"}
            </span>
          </div>

          <div className="mt-6">
            <ProductAddButton product={product} />
          </div>
        </div>
      </div>

      {/* More Products */}
      <section className="mt-12 border-t border-slate-200 pt-8">
        <h2 className="text-lg font-bold text-slate-900">
          More Homemade Products from Rajitha&apos;s Kitchen
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-2.5 hover:shadow-sm transition-shadow"
            >
              <img
                src={item.imageUrl}
                alt={item.seoTitle}
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
              <p className="mt-2 text-xs sm:text-sm font-semibold text-slate-900 line-clamp-2">
                {item.name}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                ₹{item.priceInr}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
