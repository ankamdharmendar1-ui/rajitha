import Link from "next/link";
import { ShieldCheck, Leaf, Truck, Award } from "lucide-react";

export const metadata = {
  title: "About Us | Rajitha's Kitchen",
  description:
    "Learn about Rajitha's Kitchen (Rajitha Vegetables) in Chengicherla, Hyderabad — 100% homemade Karam Podi, Ginger Garlic Paste, and pure Spice Powders.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800">
          FSSAI Certified Kitchen • Est. Hyderabad
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          About Rajitha&apos;s Kitchen
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Rajitha&apos;s Kitchen (operated under <strong>Rajitha Vegetables</strong>)
          is a family-run homemade food brand based in{" "}
          <strong>Chengicherla, Hyderabad, Telangana</strong>. We prepare
          traditional South Indian Karam Podis, fresh Ginger Garlic Paste, and
          single-origin Spice Powders in small hygienic batches without
          artificial preservatives, colours, or fillers.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <Leaf className="h-4 w-4 text-emerald-600" />
            Small-Batch Homemade Preparation
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Every jar and pouch of Karvepaaku Karam Podi, Idli Karam Podi,
            Munagaku Karam Podi, Avisala Karam Podi, and Ginger Garlic Paste is
            freshly ground and packed only after careful cleaning and roasting.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            FSSAI Registered &amp; Transparent
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            We operate in compliance with Indian food safety standards under{" "}
            <strong>FSSAI Lic. No.: 23626010000212</strong> from our registered
            facility at H No 7-1-117C, Arvinda Enclave Street No. 6,
            Chengicherla, Hyderabad – 500092.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <Truck className="h-4 w-4 text-emerald-600" />
            Direct Pan-India Dispatch
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Orders are dispatched directly from Hyderabad within 1–2 business
            days via Delhivery with live AWB tracking. Shipping is free across
            Telangana &amp; Andhra Pradesh on Karam Podi &amp; Ginger Garlic
            Paste orders.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <Award className="h-4 w-4 text-emerald-600" />
            Customer-First Support
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Reach our team anytime at{" "}
            <a
              href="mailto:contact@rajithakitchen.store"
              className="font-medium text-emerald-700 hover:underline"
            >
              contact@rajithakitchen.store
            </a>{" "}
            or{" "}
            <a
              href="tel:+919121560613"
              className="font-medium text-emerald-700 hover:underline"
            >
              +91 9121560613
            </a>{" "}
            (Mon–Sat, 9:00 AM – 7:00 PM IST).
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
        >
          Browse Homemade Products
        </Link>
        <Link
          href="/contact"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
