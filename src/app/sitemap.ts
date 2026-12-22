import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://rajithakitchen.store";
  const now = new Date();
  const routes = [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/checkout", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/track", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.5 },
    { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.5 },
    {
      path: "/cancellation-refund",
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      path: "/shipping-exchange",
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    { path: "/disclaimer", changeFrequency: "yearly" as const, priority: 0.5 },
    { path: "/contact", changeFrequency: "yearly" as const, priority: 0.6 },
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const productEntries: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [`${baseUrl}${product.imageUrl}`],
  }));

  return [...staticEntries, ...productEntries];
}
