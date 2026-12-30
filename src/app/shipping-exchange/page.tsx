import Link from "next/link";

export const metadata = {
  title: "Shipping and Exchange Policy | Rajitha's Kitchen",
  description:
    "Pan-India shipping timelines, delivery charges, and exchange policy for Rajitha's Kitchen.",
};

export default function ShippingExchangePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Shipping and Exchange Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: December 2026 • Website: rajithakitchen.store
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Dispatch &amp; Delivery Timelines
          </h2>
          <p className="mt-2">
            All orders are freshly packed and dispatched from our facility in{" "}
            <strong>Hyderabad, Telangana (500092)</strong> within{" "}
            <strong>1–2 business days</strong>. Estimated pan-India delivery
            time is <strong>2–6 business days</strong> depending on your PIN
            code.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. Shipping Charges
          </h2>
          <p className="mt-2">
            We offer <strong>Free Surface Delivery</strong> across{" "}
            <strong>Telangana &amp; Andhra Pradesh</strong> on all Karam Podi,
            Ginger Garlic Paste, and Turmeric Powder orders (orders containing
            only Dhaniya Powder carry a ₹45 delivery fee in TS &amp; AP). Delivery
            to <strong>Karnataka &amp; Tamil Nadu</strong> is ₹50, and{" "}
            <strong>Rest of India</strong> is ₹100 per order on{" "}
            <span className="font-medium">rajithakitchen.store</span>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Order Tracking
          </h2>
          <p className="mt-2">
            Once your order is dispatched, a Tracking ID (AWB) is generated. You
            can track your shipment anytime on our{" "}
            <Link
              href="/track"
              className="font-medium text-blue-600 hover:underline"
            >
              Track Order
            </Link>{" "}
            page.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            4. Exchange Policy
          </h2>
          <p className="mt-2">
            If an item arrives damaged in transit or you received the wrong
            product/weight, we will send a free replacement or issue a full
            refund once verified. Please contact us within 48 hours of delivery
            at{" "}
            <a
              href="mailto:contact@rajithakitchen.store"
              className="font-medium text-blue-600 hover:underline"
            >
              contact@rajithakitchen.store
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
