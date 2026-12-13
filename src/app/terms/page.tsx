import Link from "next/link";

export const metadata = {
  title: "Terms and Conditions | Rajitha's Kitchen",
  description: "Terms and Conditions for ordering from Rajitha's Kitchen.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Terms and Conditions
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: December 2026 • Website: rajithakitchen.store
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Introduction
          </h2>
          <p className="mt-2">
            Welcome to <strong>Rajitha&apos;s Kitchen</strong> (operated by{" "}
            <strong>Rajitha Vegetables</strong>, Hyderabad, Telangana). By
            accessing or purchasing from{" "}
            <span className="font-medium">rajithakitchen.store</span>, you agree
            to be bound by these Terms and Conditions.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. Products &amp; Pricing
          </h2>
          <p className="mt-2">
            All products (Karvepaaku Karam Podi, Idli Karam Podi, Ginger Garlic
            Paste, Dhaniya Powder, Turmeric Powder, and related homemade food
            items) are prepared in small, fresh batches. All prices are listed
            in Indian Rupees (INR). We reserve the right to update prices or
            product availability without prior notice.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Orders &amp; Payments
          </h2>
          <p className="mt-2">
            All online payments are processed securely through{" "}
            <strong>Razorpay</strong> (UPI, Credit/Debit Cards, Netbanking, and
            Wallets). Orders are confirmed and dispatched only after successful
            payment verification.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            4. User Responsibilities
          </h2>
          <p className="mt-2">
            You agree to provide accurate delivery details (including full
            address, landmark, 6-digit PIN code, and active mobile number) when
            placing an order. Incorrect or incomplete addresses may result in
            delivery delays or return-to-origin (RTO).
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            5. Contact Information
          </h2>
          <p className="mt-2">
            For any questions regarding these Terms, email us at{" "}
            <a
              href="mailto:contact@rajithakitchen.store"
              className="font-medium text-blue-600 hover:underline"
            >
              contact@rajithakitchen.store
            </a>{" "}
            or visit our{" "}
            <Link href="/contact" className="font-medium text-blue-600 hover:underline">
              Contact Us
            </Link>{" "}
            page.
          </p>
        </section>
      </div>
    </div>
  );
}
