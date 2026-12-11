/**
 * The public site origin used for canonical URLs, social previews, the
 * sitemap, robots.txt and structured data.
 *
 * Production: `SITE_ORIGIN` (for example "https://www.tgsconstruction.com"),
 * fixed at build time through next.config.ts. Set it only to the domain TGS
 * has verified and serves the site from. When it is missing, pages still
 * build and work, but every output that would advertise a domain is
 * omitted: no canonical links, no og:url or preview images, no structured
 * data and no sitemap. Nothing falls back to a guessed host.
 *
 * Test build (fixtures): `SITE_ORIGIN` is ignored, so a production domain can
 * never be attached to fixture URLs. The test build uses a reserved
 * example origin instead, https://fixture.tgs.example (set in next.config.ts;
 * override with `TGS_TEST_SITE_ORIGIN`, which must also be a reserved name
 * such as *.example, or "none" to switch it off).
 * The test build is always noindex and never publishes a sitemap.
 */
import { isTestBuild } from "@/features/navigation/TestBuildNotice";

/** RFC 2606 / RFC 6761 names that can never belong to a real site. */
function isReservedHost(host: string) {
  return /(^|\.)(example|test|invalid|localhost)$/.test(host) || /(^|\.)example\.(com|net|org)$/.test(host);
}

/** Returns "https://host" for a valid origin, null when unset; throws on a malformed value. */
export function parseOrigin(raw: string | undefined, { reservedOnly = false } = {}): string | null {
  const value = raw?.trim();
  if (!value || value === "none") return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Site origin "${value}" is not a URL. Use the form https://www.example.com.`);
  }
  if (url.protocol !== "https:") throw new Error(`Site origin "${value}" must use https.`);
  if (url.username || url.password || url.search || url.hash || (url.pathname !== "/" && url.pathname !== "")) {
    throw new Error(`Site origin "${value}" must be an origin only, with no path, query or credentials.`);
  }
  if (reservedOnly && !isReservedHost(url.hostname)) {
    throw new Error(`Test builds may only use a reserved origin (*.example, *.test), not "${value}".`);
  }
  return url.origin;
}

export const siteOrigin: string | null = isTestBuild
  ? parseOrigin(process.env.TGS_TEST_SITE_ORIGIN, { reservedOnly: true })
  : parseOrigin(process.env.SITE_ORIGIN);

/**
 * This build may publish discovery outputs (sitemap, Sitemap line in
 * robots.txt): production with a verified origin. The test build never does.
 */
export const discoverable = !isTestBuild && siteOrigin !== null;

export { isTestBuild };

/** Absolute URL for a site path, or null without an origin. */
export function absoluteUrl(path: string): string | null {
  return siteOrigin ? new URL(path, siteOrigin).toString() : null;
}

export const SITE_NAME = "TGS Construction";

export const SITE_DESCRIPTION =
  "TGS Construction plans and builds with the precision of a drawing — every line set out, checked and carried through to site.";
