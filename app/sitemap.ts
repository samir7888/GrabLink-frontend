import type { MetadataRoute } from "next";
import { PLATFORMS } from "@/lib/platforms";
import { SITE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...PLATFORMS.map((p) => ({ url: `${SITE.url}/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: `${SITE.url}/legal`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.2 },
  ];
}
