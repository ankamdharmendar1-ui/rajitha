"use client";

import { ShoppingCart, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/lib/catalog";
import { trackStoreEvent } from "@/lib/track-client";

export function ProductAddButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    trackStoreEvent("product_click", product.name);
  }, [product.name]);

  function handleAdd() {
    trackStoreEvent("add_to_cart", product.name);
    addItem(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  function handleBuyNow() {
    trackStoreEvent("buy_now", product.name);
    addItem(product, 1, false);
    router.push("/checkout");
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3">
      <button
        type="button"
        onClick={handleAdd}
        className={`flex items-center justify-center gap-1.5 sm:gap-2 sm:flex-1 rounded-lg px-3 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase text-white shadow-xs transition-all cursor-pointer active:scale-[0.98] ${
          justAdded
            ? "bg-emerald-600 hover:bg-emerald-700"
            : "bg-emerald-700 hover:bg-emerald-800"
        }`}
      >
        <ShoppingCart className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
        <span className="truncate">
          {justAdded ? "Added to Cart ✓" : "Add to Cart"}
        </span>
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        className="flex items-center justify-center gap-1.5 sm:gap-2 sm:flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 px-3 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-base font-bold text-white shadow-sm transition-all cursor-pointer active:scale-[0.98]"
      >
        <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 fill-current" />
        <span className="truncate">Buy Now</span>
      </button>
    </div>
  );
}
