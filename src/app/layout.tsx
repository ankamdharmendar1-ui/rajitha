import type { Metadata } from "next";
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
          <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p>
                © {new Date().getFullYear()} Rajitha&apos;s Kitchen (Rajitha
                Vegetables). Payments secured by Razorpay • Pan-India Express Delivery.
              </p>
              <p className="text-slate-400">
                HMAC-SHA256 Verified • Server-Computed Totals • Strict CSP
              </p>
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
