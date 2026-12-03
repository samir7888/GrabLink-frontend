import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
// Explicitly welcome search and AI answer engines (GEO).
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" },
    { userAgent: ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"], allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml` };
}
