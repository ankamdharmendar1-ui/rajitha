export const metadata = {
  title: "Privacy Policy | Rajitha's Kitchen",
  description: "Privacy Policy for Rajitha's Kitchen (rajithakitchen.store).",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: December 2026 • Website: rajithakitchen.store
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you place an order on <strong>Rajitha&apos;s Kitchen</strong>,
            we collect your name, email address, phone number, and shipping
            address solely to process and deliver your order.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. Payment Security
          </h2>
          <p className="mt-2">
            We do <strong>not</strong> store your credit/debit card numbers,
            UPI PINs, or netbanking credentials on our servers. All payments are
            processed securely by <strong>Razorpay</strong> in compliance with
            PCI-DSS standards.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Sharing of Information
          </h2>
          <p className="mt-2">
            Your shipping details (name, address, PIN code, and phone number)
            are shared only with our logistics partner to deliver your parcel
            and send delivery updates. We never sell or rent your personal data
            to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            4. Contact for Privacy Inquiries
          </h2>
          <p className="mt-2">
            If you have questions or wish to request deletion of your order
            contact details, please write to{" "}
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
