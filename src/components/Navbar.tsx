"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PackageCheck, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "./CartProvider";

export function Navbar() {
  const { totalItems, subtotalInr, setIsCartOpen } = useCart();
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = Math.max(0, window.scrollY);

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY <= 8) {
        setIsHeaderCollapsed(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (delta > 4) {
        // User scrolling down the page (swiping up): hide header & expand Cart bar
        setIsHeaderCollapsed(true);
        lastScrollY.current = currentY;
      } else if (delta < -4) {
        // Immediate scroll back toward top (swiping down): show header & shrink Cart button
        setIsHeaderCollapsed(false);
        lastScrollY.current = currentY;
      }
    };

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

      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className={`flex items-center gap-7 overflow-hidden transition-all duration-300 ease-out md:flex-none md:max-w-none md:opacity-100 md:translate-x-0 md:pointer-events-auto ${
            isHeaderCollapsed
              ? "max-w-0 flex-none opacity-0 -translate-x-3 pointer-events-none"
              : "min-w-0 flex-1 md:flex-initial opacity-100 translate-x-0"
          }`}
        >
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <img
              src="/logo.png"
              alt="Rajitha's Kitchen Logo"
              className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 rounded-lg object-cover border border-emerald-200"
            />
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[13px] sm:text-lg font-black tracking-tight text-emerald-950 uppercase whitespace-nowrap truncate">
                Rajitha&apos;s Kitchen
              </span>
              <span className="hidden sm:inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-emerald-800 border border-emerald-200 whitespace-nowrap">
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

        <div
          className={`flex items-center justify-end shrink-0 transition-all duration-300 ease-out md:w-auto md:gap-3 ${
            isHeaderCollapsed ? "w-full gap-0" : "gap-1.5 sm:gap-3"
          }`}
        >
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
            className={`md:hidden rounded-lg border border-emerald-200 text-[10px] font-semibold uppercase tracking-wider text-emerald-900 hover:bg-emerald-50 overflow-hidden transition-all duration-300 ease-out whitespace-nowrap ${
              isHeaderCollapsed
                ? "max-w-0 px-0 py-0 border-0 opacity-0 pointer-events-none"
                : "px-2 py-1.5 opacity-100"
            }`}
          >
            Track
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className={`relative inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg bg-emerald-800 text-[11px] sm:text-sm font-semibold text-white hover:bg-emerald-900 transition-all duration-300 ease-out cursor-pointer overflow-hidden whitespace-nowrap md:w-auto md:px-3.5 md:py-2 ${
              isHeaderCollapsed
                ? "w-full py-2.5 px-4 shadow-xs"
                : "px-2.5 py-1.5 sm:px-3.5 sm:py-2"
            }`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="uppercase tracking-wider text-xs">
              {isHeaderCollapsed && totalItems > 0
                ? `View Cart • ₹${subtotalInr.toLocaleString("en-IN")}`
                : "Cart"}
            </span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-emerald-900 shrink-0">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
