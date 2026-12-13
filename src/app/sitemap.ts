import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://rajithakitchen.store";
  const now = new Date();
  const routes = [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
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
    { path: "/contact", changeFrequency: "yearly" as const, priority: 0.6 },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
