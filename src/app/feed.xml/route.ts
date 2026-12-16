import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/catalog";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rajithakitchen.store";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/**
 * Google Merchant Center RSS 2.0 product feed (/feed.xml).
 * Submit this URL in Google Merchant Center -> Products -> Feeds to appear in
 * Google Shopping & Google Image Search free listings.
 */
export async function GET() {
  const itemsXml = PRODUCTS.map((product) => {
    const productUrl = `${SITE_URL}/products/${product.slug}`;
    const imageUrl = `${SITE_URL}${product.imageUrl}`;
    const shippingPrice = product.badge === "Free Delivery" ? "0.00 INR" : "45.00 INR";
    const priceBlock = product.compareAtInr
      ? `<g:price>${product.compareAtInr}.00 INR</g:price>
      <g:sale_price>${product.priceInr}.00 INR</g:sale_price>`
      : `<g:price>${product.priceInr}.00 INR</g:price>`;

    return `    <item>
      <g:id>${escapeXml(product.sku)}</g:id>
      <g:title>${escapeXml(product.seoTitle)}</g:title>
      <g:description>${escapeXml(product.description)}</g:description>
      <g:link>${escapeXml(productUrl)}</g:link>
      <g:image_link>${escapeXml(imageUrl)}</g:image_link>
      <g:availability>${product.inStock ? "in_stock" : "out_of_stock"}</g:availability>
      ${priceBlock}
      <g:brand>Rajitha&apos;s Kitchen</g:brand>
      <g:condition>new</g:condition>
      <g:google_product_category>Food, Beverages &amp; Tobacco &gt; Food Items &gt; Seasonings &amp; Spices</g:google_product_category>
      <g:identifier_exists>no</g:identifier_exists>
      <g:shipping>
        <g:country>IN</g:country>
        <g:service>Surface</g:service>
        <g:price>${shippingPrice}</g:price>
      </g:shipping>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Rajitha&apos;s Kitchen — Homemade Podi, Pastes &amp; Spices</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>100% homemade Andhra Karam Podi, Ginger Garlic Paste, and pure Spice Powders from Rajitha&apos;s Kitchen, Hyderabad.</description>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
