"use client";

import { ShoppingCart } from "lucide-react";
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
    addItem(product, 1);
    router.push("/checkout");
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        type="button"
        onClick={handleAdd}
        className={`flex-1 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm sm:text-base font-bold text-white shadow-xs transition-colors cursor-pointer ${
          justAdded
            ? "bg-emerald-600 hover:bg-emerald-700"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        <ShoppingCart className="h-4 w-4 shrink-0" />
        {justAdded
          ? "Added to Cart ✓"
          : isFreeDelivery
          ? "Add to Cart • Free Delivery"
          : "Add to Cart"}
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        className="flex-1 flex items-center justify-center rounded-xl border-2 border-slate-900 bg-white px-5 py-3 text-sm sm:text-base font-bold text-slate-900 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
      >
        Buy Now (Razorpay)
      </button>
    </div>
  );
}
