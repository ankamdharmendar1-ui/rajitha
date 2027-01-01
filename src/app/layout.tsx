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
    "Shop authentic homemade Karvepaku Karam Podi, Idli Karam Podi, pure Ginger Garlic Paste, Dhaniya Powder & Turmeric Powder from Rajitha's Kitchen (Rajitha Kitchen), Hyderabad. Free delivery in Telangana & AP.",
  keywords: [
    "Rajitha Kitchen",
    "Rajitha's Kitchen",
    "Rajitha Kitchen Hyderabad",
    "Rajitha's Kitchen store",
    "rajithakitchen.store",
    "homemade karam podi",
    "karvepaku karam podi",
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
      "100% homemade Karvepaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste & fresh Spice Powders from Rajitha's Kitchen, Hyderabad. Free delivery in Telangana & AP.",
    url: SITE_URL,
    siteName: "Rajitha's Kitchen",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/products/karvepaaku-podi.jpg",
        width: 800,
        height: 800,
        alt: "Rajitha's Kitchen Homemade Karvepaku Karam Podi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajitha's Kitchen (Rajitha Kitchen) | Homemade Podi & Pastes",
    description:
      "Fresh homemade Karvepaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste & Spice Powders. Free delivery in Telangana & AP.",
    images: ["/products/karvepaaku-podi.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
      "@type": ["OnlineStore", "Organization"],
      name: "Rajitha's Kitchen",
      legalName: "Rajitha Vegetables",
      alternateName: ["Rajitha Kitchen", "rajithakitchen.store"],
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/logo.png`,
      email: "contact@rajithakitchen.store",
      telephone: "+919121560613",
      priceRange: "₹60 - ₹420",
      currenciesAccepted: "INR",
      paymentAccepted: "UPI, Credit Card, Debit Card, Netbanking, Wallets",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9121560613",
        email: "contact@rajithakitchen.store",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Telugu", "Hindi"],
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 2,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
        merchantReturnLink: `${SITE_URL}/cancellation-refund`,
      },
      hasShippingService: [
        {
          "@type": "ShippingService",
          name: "Free Surface Delivery (Telangana & Andhra Pradesh)",
          fulfillmentType: "https://schema.org/FulfillmentTypeDelivery",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "DAY",
          },
          shippingConditions: {
            "@type": "ShippingConditions",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "IN",
              addressRegion: ["Telangana", "Andhra Pradesh"],
            },
            shippingRate: {
              "@type": "MonetaryAmount",
              value: 0,
              currency: "INR",
            },
            transitTime: {
              "@type": "QuantitativeValue",
              minValue: 2,
              maxValue: 4,
              unitCode: "DAY",
            },
          },
        },
        {
          "@type": "ShippingService",
          name: "Standard Surface Delivery (Karnataka & Tamil Nadu)",
          fulfillmentType: "https://schema.org/FulfillmentTypeDelivery",
          shippingConditions: {
            "@type": "ShippingConditions",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "IN",
              addressRegion: ["Karnataka", "Tamil Nadu"],
            },
            shippingRate: {
              "@type": "MonetaryAmount",
              value: 50,
              currency: "INR",
            },
            transitTime: {
              "@type": "QuantitativeValue",
              minValue: 3,
              maxValue: 5,
              unitCode: "DAY",
            },
          },
        },
        {
          "@type": "ShippingService",
          name: "Pan-India Surface Delivery (Rest of India)",
          fulfillmentType: "https://schema.org/FulfillmentTypeDelivery",
          shippingConditions: {
            "@type": "ShippingConditions",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "IN",
            },
            shippingRate: {
              "@type": "MonetaryAmount",
              value: 100,
              currency: "INR",
            },
            transitTime: {
              "@type": "QuantitativeValue",
              minValue: 3,
              maxValue: 6,
              unitCode: "DAY",
            },
          },
        },
      ],
      description:
        "Rajitha's Kitchen (Rajitha Kitchen) offers 100% homemade, preservative-free Karvepaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste, Dhaniya Powder, and Turmeric Powder from Hyderabad with free delivery across Telangana & Andhra Pradesh (₹50 in Karnataka & Tamil Nadu, ₹100 across the rest of India).",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Chengicherla",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500092",
        addressCountry: "IN",
      },
      areaServed: "IN",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Rajitha's Kitchen Homemade Products",
        itemListElement: PRODUCTS.map((product) => {
          const shippingDetails = {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: product.badge === "Free Delivery" ? 0 : 45,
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
          };
          const hasMerchantReturnPolicy = {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "IN",
            returnPolicyCategory:
              "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: 2,
            returnMethod: "https://schema.org/ReturnByMail",
            returnFees: "https://schema.org/FreeReturn",
          };
          return {
            "@type": "Offer",
            price: product.priceInr,
            priceCurrency: "INR",
            priceValidUntil: "2027-12-31",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/products/${product.slug}`,
            shippingDetails,
            hasMerchantReturnPolicy,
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
              offers: {
                "@type": "Offer",
                url: `${SITE_URL}/products/${product.slug}`,
                priceCurrency: "INR",
                price: product.priceInr,
                priceValidUntil: "2027-12-31",
                availability: "https://schema.org/InStock",
                itemCondition: "https://schema.org/NewCondition",
                seller: {
                  "@type": "Organization",
                  name: "Rajitha's Kitchen",
                },
                shippingDetails,
                hasMerchantReturnPolicy,
              },
            },
          };
        }),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Are Rajitha's Kitchen products 100% homemade and preservative-free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. All Karam Podis (Karvepaku, Idli, Munagaku, Avisala), Ginger Garlic Paste, Dhaniya Powder, and Turmeric Powder are prepared in small homemade batches in Chengicherla, Hyderabad under FSSAI License 23626010000212 with zero artificial preservatives or food colours.",
          },
        },
        {
          "@type": "Question",
          name: "What are the delivery charges across India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shipping is free across Telangana and Andhra Pradesh on all orders. Delivery to Karnataka and Tamil Nadu is ₹50 per order, and Rest of India is ₹100 per order.",
          },
        },
        {
          "@type": "Question",
          name: "How fast are orders dispatched and how do I track my parcel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Orders are freshly packed and dispatched within 1–2 business days via Delhivery Surface with an instant AWB tracking ID. Delivery takes 2–6 business days across India, and you can track your parcel anytime at https://rajithakitchen.store/track.",
          },
        },
        {
          "@type": "Question",
          name: "How should I store homemade Ginger Garlic Paste without preservatives?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Refrigerate immediately upon delivery and always use a clean, dry spoon to keep the preservative-free Ginger Garlic Paste fresh.",
          },
        },
      ],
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
          <footer className="border-t border-emerald-900 bg-emerald-950 py-10 text-xs text-emerald-100/80">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-3">
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-medium tracking-wide uppercase text-[11px] text-emerald-100">
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms &amp; Conditions
                  </Link>
                  <Link href="/privacy-policy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                  <Link
                    href="/cancellation-refund"
                    className="hover:text-white transition-colors"
                  >
                    Cancellation &amp; Refund
                  </Link>
                  <Link
                    href="/shipping-exchange"
                    className="hover:text-white transition-colors"
                  >
                    Shipping &amp; Exchange
                  </Link>
                  <Link href="/disclaimer" className="hover:text-white transition-colors">
                    Disclaimer
                  </Link>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-emerald-200">
                  <a
                    href="tel:+919121560613"
                    className="font-medium hover:text-white hover:underline"
                  >
                    +91 9121560613
                  </a>
                  <span aria-hidden="true">•</span>
                  <a
                    href="mailto:contact@rajithakitchen.store"
                    className="font-medium hover:text-white hover:underline"
                  >
                    contact@rajithakitchen.store
                  </a>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-emerald-900 pt-5 text-emerald-200/80 text-center sm:text-left">
                <p>
                  © {new Date().getFullYear()} Rajitha&apos;s Kitchen. Payments
                  secured by Razorpay • Delhivery Surface Shipping.
                </p>
                <p className="text-emerald-100 font-medium">
                  Chengicherla, Hyderabad, Telangana 500092 • FSSAI: 23626010000212
                </p>
              </div>
            </div>
          </footer>
        </CartProvider>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=G-6LB35ZLS47"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
