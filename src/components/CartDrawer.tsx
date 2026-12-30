"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { calculateShippingInr } from "@/lib/catalog";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    subtotalInr,
    totalWeightGrams,
  } = useCart();

  const pushedCartStateRef = useRef(false);

  useEffect(() => {
    if (!isCartOpen) return;

    if (!pushedCartStateRef.current && window.location.hash !== "#cart") {
      window.history.pushState(
        { ...(window.history.state ?? {}), rkCartOpen: true },
        "",
        `${window.location.pathname}${window.location.search}#cart`
      );
      pushedCartStateRef.current = true;
    }

    const closeFromHistory = () => {
      if (window.location.hash !== "#cart") {
        pushedCartStateRef.current = false;
        setIsCartOpen(false);
      }
    };

    window.addEventListener("popstate", closeFromHistory);
    window.addEventListener("hashchange", closeFromHistory);
    return () => {
      window.removeEventListener("popstate", closeFromHistory);
      window.removeEventListener("hashchange", closeFromHistory);
    };
  }, [isCartOpen, setIsCartOpen]);

  function handleCloseCart() {
    if (pushedCartStateRef.current || window.location.hash === "#cart") {
      window.history.back();
      return;
    }
    setIsCartOpen(false);
  }

  if (!isCartOpen) return null;

  const estimatedPrepaidShipping = calculateShippingInr(
    items.map((i) => ({ productId: i.product.id }))
  );

  return (
    <div
      onClick={handleCloseCart}
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-slate-900" />
            <h2 className="text-lg font-semibold text-slate-900">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={handleCloseCart}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 rounded-full bg-slate-100 p-4 text-slate-400">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="text-base font-medium text-slate-900">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Add products to your cart — Free delivery in Telangana &amp; AP.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-slate-100">
              {items.map(({ product, quantity }, idx) => (
                <li
                  key={product.id}
                  style={{ animationDelay: `${Math.min(idx, 5) * 45}ms` }}
                  className="animate-stagger-in flex gap-4 py-4"
                >
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 bg-white object-cover object-center"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {product.name}
                      </h3>
                      <p className="text-sm font-semibold text-slate-900">
                        ₹{(product.priceInr * quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      ₹{product.priceInr.toLocaleString("en-IN")} each •{" "}
                      {product.weightGrams}g
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          className="btn-spring p-1.5 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-slate-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="btn-spring p-1.5 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
              {estimatedPrepaidShipping === 0 && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Free Shipping (Telangana &amp; AP)</span>
                </div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">
                  ₹{subtotalInr.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery ({totalWeightGrams}g • TS &amp; AP)</span>
                <span
                  className={`font-medium ${
                    estimatedPrepaidShipping === 0
                      ? "text-emerald-700"
                      : "text-slate-900"
                  }`}
                >
                  {estimatedPrepaidShipping === 0
                    ? "FREE"
                    : `₹${estimatedPrepaidShipping}`}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Free in Telangana &amp; AP • ₹50 Karnataka/TN • ₹100 Rest of India
              </p>
              {estimatedPrepaidShipping > 0 && (
                <p className="text-xs text-slate-500">
                  Add any Podi, Ginger Garlic Paste, or Turmeric Powder to waive
                  the ₹45 Dhaniya Powder delivery fee in TS &amp; AP.
                </p>
              )}
            </div>

            <Link
              href="/checkout"
              onClick={() => {
                pushedCartStateRef.current = false;
                setIsCartOpen(false);
              }}
              className="btn-spring mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-emerald-800"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
