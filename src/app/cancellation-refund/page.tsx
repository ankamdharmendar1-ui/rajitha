export const metadata = {
  title: "Cancellation and Refund Policy | Rajitha's Kitchen",
  description:
    "Order cancellation and refund policy for Rajitha's Kitchen homemade food products.",
};

export default function CancellationRefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Cancellation and Refund Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: December 2026 • Website: rajithakitchen.store
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Order Cancellation
          </h2>
          <p className="mt-2">
            You may request an order cancellation within{" "}
            <strong>2 hours</strong> of placing the order, provided the parcel
            has not yet been packed or handed over to the courier. Once
            dispatched, orders cannot be cancelled.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. Refunds for Damaged or Incorrect Items
          </h2>
          <p className="mt-2">
            Because our products are fresh homemade food items (Karam Podi,
            Ginger Garlic Paste, and Spice Powders), opened or used food jars
            and pouches cannot be returned. However, if you receive a{" "}
            <strong>damaged, leaked, expired, or wrong item</strong>, please
            share an unboxing photo or short video within{" "}
            <strong>48 hours of delivery</strong> at{" "}
            <a
              href="mailto:contact@rajithakitchen.store"
              className="font-medium text-blue-600 hover:underline"
            >
              contact@rajithakitchen.store
            </a>{" "}
            or call <strong>+91 9121560613</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Refund Processing Timeline
          </h2>
          <p className="mt-2">
            Once your cancellation or refund request is approved, the refund
            will be initiated to your original payment method (UPI, Card, or
            Bank Account) via Razorpay and typically credits within{" "}
            <strong>5–7 business days</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
