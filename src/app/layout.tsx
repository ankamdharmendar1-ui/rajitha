import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { Navbar } from "@/components/Navbar";
import { PRODUCTS } from "@/lib/catalog";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rajithakitchen.store";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Rajitha's Kitchen | Buy Homemade Karam Podi, Ginger Garlic Paste & Spices Online",
    template: "%s | Rajitha's Kitchen",
  },
  description:
    "Shop authentic homemade Karvepaaku Karam Podi, Idli Karam Podi, pure Ginger Garlic Paste, Dhaniya Powder & Turmeric Powder from Rajitha's Kitchen (Rajitha Kitchen), Hyderabad. Free pan-India delivery.",
  keywords: [
    "Rajitha Kitchen",
    "Rajitha's Kitchen",
    "Rajitha Kitchen Hyderabad",
    "Rajitha's Kitchen store",
    "rajithakitchen.store",
    "homemade karam podi",
    "karvepaaku karam podi",
    "curry leaf powder Hyderabad",
    "idli karam podi",
    "homemade ginger garlic paste",
    "preservative free ginger garlic paste",
    "dhaniya powder",
    "homemade turmeric powder",
    "Andhra homemade spice powders",
    "natural homemade food India",
  ],
  authors: [{ name: "Rajitha's Kitchen" }],
  creator: "Rajitha's Kitchen",
  publisher: "Rajitha's Kitchen",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Rajitha's Kitchen (Rajitha Kitchen) | Homemade Podi & Pastes",
    description:
      "100% homemade Karvepaaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste & fresh Spice Powders from Rajitha's Kitchen, Hyderabad. Free pan-India delivery.",
    url: SITE_URL,
    siteName: "Rajitha's Kitchen",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/products/karvepaaku-podi.jpg",
        width: 800,
        height: 800,
        alt: "Rajitha's Kitchen Homemade Karvepaaku Karam Podi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajitha's Kitchen (Rajitha Kitchen) | Homemade Podi & Pastes",
    description:
      "Fresh homemade Karvepaaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste & Spice Powders. Free delivery across India.",
    images: ["/products/karvepaaku-podi.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Rajitha's Kitchen",
      alternateName: ["Rajitha Kitchen", "rajithakitchen.store"],
      url: SITE_URL,
    },
    {
      "@type": "OnlineStore",
      name: "Rajitha's Kitchen",
      alternateName: "Rajitha Kitchen",
      url: SITE_URL,
      email: "contact@rajithakitchen.store",
      telephone: "+919121560613",
      description:
        "Rajitha's Kitchen (Rajitha Kitchen) offers 100% homemade, preservative-free Karvepaaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste, Dhaniya Powder, and Turmeric Powder from Hyderabad with free pan-India delivery.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500092",
        addressCountry: "IN",
      },
      areaServed: "IN",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Rajitha's Kitchen Homemade Products",
        itemListElement: PRODUCTS.map((product) => ({
          "@type": "Offer",
          price: product.priceInr,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/products/${product.slug}`,
          itemOffered: {
            "@type": "Product",
            name: product.seoTitle,
            sku: product.sku,
            category: product.category,
            description: product.description,
            image: `${SITE_URL}${product.imageUrl}`,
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
        })),
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-800 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-200 bg-slate-50/70 py-8 text-xs text-slate-600">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2">
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium text-slate-700">
                  <Link href="/terms" className="hover:text-blue-600">
                    Terms and Conditions
                  </Link>
                  <Link href="/privacy-policy" className="hover:text-blue-600">
                    Privacy Policy
                  </Link>
                  <Link
                    href="/cancellation-refund"
                    className="hover:text-blue-600"
                  >
                    Cancellation and Refund
                  </Link>
                  <Link
                    href="/shipping-exchange"
                    className="hover:text-blue-600"
                  >
                    Shipping and Exchange
                  </Link>
                  <Link href="/contact" className="hover:text-blue-600">
                    Contact Us
                  </Link>
                </div>
                <a
                  href="mailto:contact@rajithakitchen.store"
                  className="font-medium text-blue-600 hover:underline"
                >
                  contact@rajithakitchen.store
                </a>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-200/80 pt-4 text-slate-500">
                <p>
                  © {new Date().getFullYear()} Rajitha&apos;s Kitchen (Rajitha
                  Vegetables). Payments secured by Razorpay • Pan-India Express
                  Delivery.
                </p>
                <p className="text-slate-500 font-medium">
                  FSSAI Lic. No.: 23626010000212 • Hyderabad – 500092
                </p>
              </div>
            </div>
          </footer>
        </CartProvider>
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
