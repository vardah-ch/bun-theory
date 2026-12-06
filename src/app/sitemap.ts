import type { MetadataRoute } from "next";
import { getMenu } from "@/lib/data/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bun-theory-six.vercel.app";
  const { products } = await getMenu();
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/menu`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/build`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
    ...products.filter((p) => p.available).map((p) => ({ url: `${base}/menu/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
