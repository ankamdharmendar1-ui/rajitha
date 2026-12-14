"use client";

import Link from "next/link";
import { PackageCheck, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "./CartProvider";

export function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt="Rajitha's Kitchen Logo"
              className="h-10 w-10 rounded-xl object-cover object-top border border-amber-200 shadow-xs"
            />
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                Rajitha&apos;s Kitchen
              </span>
              <span className="hidden sm:inline-block ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 border border-emerald-200">
                Rajitha Vegetables
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Products
            </Link>
            <Link
              href="/track"
              className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <PackageCheck className="h-4 w-4 text-slate-500" />
              Track Order
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-4 text-xs text-slate-500 mr-2">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              Razorpay Secured
            </span>
            <span className="flex items-center gap-1">
              <Truck className="h-4 w-4 text-rose-600" />
              Express Delivery
            </span>
          </div>

          <Link
            href="/track"
            className="md:hidden rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Track
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
