"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PackageCheck, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "./CartProvider";

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white">
      <div className="bg-emerald-950 py-1.5 overflow-hidden text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-emerald-50">
        <div className="flex w-max whitespace-nowrap animate-marquee-ltr">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="mx-6">
              Free Shipping in Telangana &amp; AP • 100% Homemade • FSSAI
              23626010000212
            </span>
          ))}
        </div>
      </div>

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 overflow-hidden transition-all duration-200 md:h-16 md:opacity-100 md:pointer-events-auto ${
          isScrolled
            ? "h-0 opacity-0 pointer-events-none"
            : "h-14 sm:h-16 opacity-100"
        }`}
      >
        <div className="flex items-center gap-7">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Rajitha's Kitchen Logo"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg object-cover border border-emerald-200"
            />
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-black tracking-tight text-emerald-950 uppercase">
                Rajitha&apos;s Kitchen
              </span>
              <span className="hidden sm:inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-emerald-800 border border-emerald-200">
                Est. Hyderabad
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-[0.12em] uppercase text-emerald-900/75">
            <Link href="/" className="hover:text-emerald-950 transition-colors">
              Shop All
            </Link>
            <Link
              href="/track"
              className="flex items-center gap-1.5 hover:text-emerald-950 transition-colors"
            >
              <PackageCheck className="h-4 w-4 text-emerald-700" />
              Track Order
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden lg:flex items-center gap-4 text-[11px] font-medium text-emerald-900/70 mr-2">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              Razorpay Secured
            </span>
            <span className="flex items-center gap-1">
              <Truck className="h-3.5 w-3.5 text-emerald-700" />
              Delhivery Surface
            </span>
          </div>

          <Link
            href="/track"
            className="md:hidden rounded-lg border border-emerald-200 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-900 hover:bg-emerald-50"
          >
            Track
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-900 transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="uppercase tracking-wider text-xs">Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-emerald-900">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
