import type { MetadataRoute } from "next";
import { absoluteUrl, discoverable, isTestBuild } from "@/features/seo/origin";

/**
 * Production allows crawling and names the sitemap once a verified origin
 * is set. The fixture-backed test build disallows everything (its pages
 * are also noindex).
 */
export default function robots(): MetadataRoute.Robots {
  if (isTestBuild) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(discoverable && { sitemap: absoluteUrl("/sitemap.xml") ?? undefined }),
  };
}
