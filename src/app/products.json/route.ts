import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/catalog";
import { getProductSeoProfile } from "@/lib/product-seo";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rajithakitchen.store";

/**
 * Machine-readable JSON catalog (/products.json) for AI crawlers,
 * shopping assistants, and structured product indexing.
 */
export async function GET() {
  const payload = {
    store: {
      name: "Rajitha's Kitchen",
      legalName: "Rajitha Vegetables",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      fssaiLicense: "23626010000212",
      address: "Chengicherla, Hyderabad, Telangana 500092, India",
      email: "contact@rajithakitchen.store",
      phone: "+91 9121560613",
      currency: "INR",
      paymentMethods: ["UPI", "Cards", "Netbanking", "Wallets (Razorpay)"],
      shippingPolicy: {
        telanganaAndAndhraPradesh:
          "Free on all Karam Podi, Ginger Garlic Paste & Turmeric Powder orders; ₹45 for Dhaniya-Powder-only orders",
        karnatakaAndTamilNadu: "₹50 flat per order",
        restOfIndia: "₹100 flat per order",
        dispatchTimeDays: "1-2 business days",
        transitTimeDays: "2-6 business days via Delhivery Surface",
      },
      feeds: {
        xmlFeed: `${SITE_URL}/feed.xml`,
        sitemap: `${SITE_URL}/sitemap.xml`,
        llmsTxt: `${SITE_URL}/llms.txt`,
      },
    },
    productCount: PRODUCTS.length,
    products: PRODUCTS.map((p) => {
      const seo = getProductSeoProfile(p.id);
      return {
        id: p.id,
        sku: p.sku,
        slug: p.slug,
        name: p.name,
        seoTitle: p.seoTitle,
        category: p.category,
        description: p.description,
        priceInr: p.priceInr,
        compareAtInr: p.compareAtInr ?? null,
        currency: "INR",
        weightGrams: p.weightGrams,
        inStock: p.inStock,
        freeShippingEligibleInTgAp: p.badge === "Free Delivery",
        url: `${SITE_URL}/products/${p.slug}`,
        imageUrl: `${SITE_URL}${p.imageUrl}`,
        teluguToEnglish: seo?.teluguToEnglish ?? null,
        alsoKnownAs: seo?.alsoKnownAs ?? [],
        keywords: seo?.keywords ?? [],
        ingredients: seo?.ingredients ?? null,
        howToUse: seo?.howToUse ?? null,
        shelfLifeAndStorage: seo?.shelfLifeAndStorage ?? null,
      };
    }),
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600",
    },
  });
}
