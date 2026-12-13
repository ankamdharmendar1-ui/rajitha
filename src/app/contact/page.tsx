import { Mail, MapPin, Phone, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us | Rajitha's Kitchen",
  description:
    "Contact Rajitha's Kitchen (Rajitha Vegetables) in Hyderabad for orders, support, and bulk inquiries.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Contact Us
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Have a question about your order, delivery, or homemade products? Reach
        out to us using the details below.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <Mail className="h-4 w-4 text-blue-600" />
            Email Support
          </div>
          <p className="mt-2 text-sm text-slate-700">
            <a
              href="mailto:contact@rajithakitchen.store"
              className="font-medium text-blue-600 hover:underline"
            >
              contact@rajithakitchen.store
            </a>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            We typically reply within 24 hours.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <Phone className="h-4 w-4 text-emerald-600" />
            Phone / WhatsApp
          </div>
          <p className="mt-2 text-sm font-medium text-slate-900">
            +91 9121560613
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            Mon–Sat, 9:00 AM – 7:00 PM IST
          </p>
        </div>

        <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <MapPin className="h-4 w-4 text-rose-500" />
            Registered Business Address
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            <strong>Rajitha&apos;s Kitchen</strong> (Rajitha Vegetables)
            <br />
            H No 7-1-117C, Arvinda Enclave, Street No. 6,
            <br />
            Chengicherla, Hyderabad, Telangana – 500092, India
            <br />
            <span className="mt-1 inline-block font-medium text-slate-800">
              FSSAI Lic. No.: 23626010000212
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
