export const metadata = {
  title: "Disclaimer | Rajitha's Kitchen",
  description:
    "Product, allergen, storage, and website information disclaimer for Rajitha's Kitchen.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Disclaimer
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: December 2026 • Website: rajithakitchen.store
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Homemade Food &amp; Natural Variations
          </h2>
          <p className="mt-2">
            All products sold on{" "}
            <span className="font-medium">rajithakitchen.store</span> (Karam
            Podis, Ginger Garlic Paste, and Spice Powders) are freshly prepared
            in small homemade batches without synthetic preservatives or
            artificial food dyes. Minor natural variations in colour, aroma, or
            texture between harvests are normal and reflect authentic natural
            ingredients.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. Allergen &amp; Dietary Notice
          </h2>
          <p className="mt-2">
            Our kitchen handles lentils (urad dal, chana dal), sesame seeds,
            peanuts, curry leaves, garlic, ginger, flax seeds (avisalu), moringa
            leaves, and dry spices. Customers with food allergies or specific
            medical conditions should review product ingredients carefully
            before consumption or contact us prior to ordering.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Storage &amp; Shelf Life
          </h2>
          <p className="mt-2">
            Because our Ginger Garlic Paste contains zero chemical
            preservatives, please refrigerate immediately upon delivery and use
            a clean, dry spoon. Karam Podis and Spice Powders should be stored
            in an airtight container in a cool, dry place away from moisture.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            4. General Health Information
          </h2>
          <p className="mt-2">
            Product descriptions regarding traditional culinary ingredients
            (such as curry leaves, moringa, or flax seeds) are for general
            informational purposes only and are not intended as medical advice,
            diagnosis, or treatment.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            5. Business &amp; Contact Details
          </h2>
          <p className="mt-2">
            <strong>Rajitha&apos;s Kitchen (Rajitha Vegetables)</strong>
            <br />
            H No 7-1-117C, Arvinda Enclave Street No. 6, Chengicherla,
            Hyderabad, Telangana – 500092, India
            <br />
            FSSAI Lic. No.: 23626010000212 • Email:{" "}
            <a
              href="mailto:contact@rajithakitchen.store"
              className="font-medium text-blue-600 hover:underline"
            >
              contact@rajithakitchen.store
            </a>{" "}
            • Phone: +91 9121560613
          </p>
        </section>
      </div>
    </div>
  );
}
