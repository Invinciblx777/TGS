import { connection } from "next/server";
import { discoverablePaths } from "@/features/seo/discovery";
import { absoluteUrl, discoverable } from "@/features/seo/origin";

/**
 * sitemap.xml: every page that renders and may be indexed, from the same
 * records as the routes. Built per request because openings close at a set
 * time. Without a verified origin, and in the test build, there is no
 * sitemap (404) rather than one that names a guessed domain.
 */
export async function GET() {
  await connection();
  if (!discoverable) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain" } });
  const urls = discoverablePaths()
    .map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" } });
}
