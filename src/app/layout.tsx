import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rajithakitchen.store"
  ),
  title: "Rajitha's Kitchen | Homemade Podi, Ginger Garlic Paste & Spices",
  description:
    "Order fresh homemade Karvepaaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste, and Dhaniya Powder from Rajitha's Kitchen with Razorpay & pan-India delivery.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rajitha's Kitchen | Homemade Podi, Ginger Garlic Paste & Spices",
    description:
      "Authentic homemade Karvepaaku Karam Podi, Idli Karam Podi, Ginger Garlic Paste & Spice Powders delivered across India.",
    url: "https://rajithakitchen.store",
    siteName: "Rajitha's Kitchen",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-800 font-sans">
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
