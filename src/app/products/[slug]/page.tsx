import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { ProductAddButton } from "@/components/ProductAddButton";
import { getProductBySlug, PRODUCTS } from "@/lib/catalog";
import { getProductSeoProfile } from "@/lib/product-seo";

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

  const seoProfile = getProductSeoProfile(product.id);

  return {
    title: {
      absolute: product.seoTitle,
    },
    description: `${product.description}${seoProfile ? ` (${seoProfile.teluguToEnglish}).` : ""} Order online at ₹${product.priceInr} from Rajitha's Kitchen, Hyderabad. FSSAI certified (23626010000212).`,
    keywords: seoProfile?.keywords,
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
  const packType = product.name.toLowerCase().includes("bottle")
    ? "Bottle"
    : "Pouch";
  const weightLabel =
    product.weightGrams >= 1000
      ? `${product.weightGrams / 1000} kg`
      : `${product.weightGrams}g`;

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const seoProfile = getProductSeoProfile(product.id);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.seoTitle,
        sku: product.sku,
        mpn: product.sku,
        url: `${SITE_URL}/products/${product.slug}`,
        category: product.category,
        description: product.description,
        ...(seoProfile
          ? {
              alternateName: seoProfile.alsoKnownAs,
              keywords: seoProfile.keywords.join(", "),
            }
          : {}),
        weight: {
          "@type": "QuantitativeValue",
          value: product.weightGrams,
          unitCode: "GRM",
        },
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}${product.imageUrl}`,
          caption: product.seoTitle,
        },
        brand: {
          "@type": "Brand",
          name: "Rajitha's Kitchen",
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/products/${product.slug}`,
          priceCurrency: "INR",
          price: product.priceInr,
          priceValidUntil: "2027-12-31",
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: {
            "@type": "Organization",
            name: "Rajitha's Kitchen",
            url: SITE_URL,
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: isFreeDelivery ? 0 : 45,
              currency: "INR",
            },
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "IN",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 1,
                maxValue: 2,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 2,
                maxValue: 6,
                unitCode: "DAY",
              },
            },
          },
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "IN",
            returnPolicyCategory:
              "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: 2,
            returnMethod: "https://schema.org/ReturnByMail",
            returnFees: "https://schema.org/FreeReturn",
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
      ...(seoProfile && seoProfile.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: seoProfile.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-3.5 py-2.5 sm:px-6 sm:py-8 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-emerald-700 transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        Back to all Rajitha&apos;s Kitchen products
      </Link>

      <div className="mt-2 sm:mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-[380px_1fr] lg:grid-cols-[430px_1fr] md:gap-8 lg:gap-10 md:items-start">
        {/* Product Image */}
        <div className="relative mx-auto w-full max-w-[205px] sm:max-w-[260px] md:max-w-none aspect-square md:aspect-[4/4.3] md:sticky md:top-24 overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50/30 shadow-xs">
          <span
            title="100% Vegetarian"
            className="absolute right-2.5 top-2.5 z-10 flex h-5 w-5 items-center justify-center rounded-xs border-2 border-emerald-700 bg-white/95 shadow-xs"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-700" />
          </span>
          <img
            src={product.imageUrl}
            alt={product.seoTitle}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col md:rounded-2xl md:border md:border-emerald-100 md:bg-white md:p-6 md:shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-semibold text-emerald-700 uppercase tracking-wide">
              {product.category} • 100% Homemade
            </span>
            <span className="hidden sm:inline-block text-[11px] text-slate-400">
              SKU: {product.sku}
            </span>
          </div>

          <h1 className="mt-1 sm:mt-1.5 text-lg sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-slate-900 leading-snug">
            {product.name}
          </h1>

          <div className="mt-1 flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-600">
            <span className="font-semibold text-emerald-700">
              ✓ FSSAI Certified (23626010000212)
            </span>
            <span className="sm:hidden text-slate-300">•</span>
            <span className="sm:hidden text-[11px] text-slate-500">SKU: {product.sku}</span>
          </div>

          <div className="mt-2 sm:mt-4 flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {product.priceInr.toLocaleString("en-IN")}
            </span>
            <span className="rounded-full bg-slate-100 border border-slate-200 px-3 py-0.5 text-xs font-semibold text-slate-700">
              {packType} • {weightLabel}
            </span>
          </div>
          <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-slate-500">
            Inclusive of all taxes • Dispatched fresh from Hyderabad
          </p>

          <div className="mt-2.5 sm:mt-5">
            <ProductAddButton product={product} />
          </div>

          <div className="mt-3 sm:mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-medium text-emerald-950 flex items-center gap-2">
            <Truck className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              {isFreeDelivery
                ? "Free Delivery to Telangana & Andhra Pradesh • Instant Delhivery AWB Tracking"
                : "₹45 Delivery in Telangana & Andhra Pradesh (Free with any Podi/Paste)"}
            </span>
          </div>

          <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed text-slate-700">
            {product.description}
          </p>

          <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" /> 100% Homemade
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" /> No Preservatives
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" /> FSSAI: 23626010000212
            </span>
          </div>
        </div>
      </div>

      {/* Product Trust Details, Ingredients & FAQs */}
      {seoProfile && (
        <section className="mt-10 border-t border-slate-200 pt-8 space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-bold text-slate-900">Ingredients</h2>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {seoProfile.ingredients}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-bold text-slate-900">
                How to Serve &amp; Use
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {seoProfile.howToUse}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-bold text-slate-900">
                Storage &amp; Shelf Life
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {seoProfile.shelfLifeAndStorage}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-emerald-900">
              Telugu &amp; English:{" "}
              <span className="font-medium text-slate-800">
                {seoProfile.teluguToEnglish}
              </span>
            </p>
            <p className="text-xs font-semibold text-emerald-900">
              Also searched as:{" "}
              <span className="font-normal text-slate-700">
                {seoProfile.alsoKnownAs.join(" • ")}
              </span>
            </p>
          </div>

          {seoProfile.faqs.length > 0 && (
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {seoProfile.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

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
                {item.priceInr}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
