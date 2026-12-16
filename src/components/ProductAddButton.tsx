"use client";

import { ShoppingCart, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/lib/catalog";

export function ProductAddButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [justAdded, setJustAdded] = useState(false);

  const isFreeDelivery = product.badge === "Free Delivery";

  function handleAdd() {
    addItem(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  function handleBuyNow() {
    addItem(product, 1, false);
    router.push("/checkout");
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        type="button"
        onClick={handleAdd}
        className={`flex-1 flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-xs transition-all cursor-pointer active:scale-[0.98] ${
          justAdded
            ? "bg-emerald-600 hover:bg-emerald-700"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        <ShoppingCart className="h-4 w-4 shrink-0" />
        {justAdded
          ? "Added to Cart ✓"
          : isFreeDelivery
          ? "Add to Cart • Free in TS & AP"
          : "Add to Cart"}
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-sm transition-all cursor-pointer active:scale-[0.98]"
      >
        <Zap className="h-4 w-4 shrink-0 fill-current" />
        Buy Now — Instant Checkout
      </button>
    </div>
  );
}
