import type { Metadata } from "next";
import { absoluteUrl, isTestBuild, SITE_NAME } from "./origin";
import { DEFAULT_SOCIAL_IMAGE, SOCIAL_IMAGE_SIZE, type SocialImageRef } from "./social";

type PageSeo = {
  /** Page title; the layout adds " · TGS Construction" unless `absoluteTitle`. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** The page's canonical path, e.g. "/projects?status=completed". */
  path: string;
  /** Keep the page out of search results (it stays crawlable: follow). */
  noindex?: boolean;
  /** Set false for pages that should not declare a canonical URL (e.g. an empty result page). */
  canonical?: boolean;
  image?: SocialImageRef;
  type?: "website" | "article";
};

/** Search results show about 155–160 characters; longer text is shortened at a word. */
function summarise(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:—–-]+$/, "")}…`;
}

/**
 * Search and social metadata for a page. Every route builds its metadata
 * here, from the same record that decides whether the page renders.
 *
 * Without a verified origin (see origin.ts) the canonical link, og:url and
 * preview images are left out rather than resolved against a guessed host.
 * The test build is always noindex, nofollow.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  noindex = false,
  canonical = true,
  image = DEFAULT_SOCIAL_IMAGE,
  type = "website",
}: PageSeo): Metadata {
  description = summarise(description);
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image.path);
  const images = imageUrl ? [{ url: imageUrl, ...SOCIAL_IMAGE_SIZE, alt: image.alt, type: image.type }] : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: url && canonical ? { canonical: url } : undefined,
    robots: isTestBuild ? { index: false, follow: false } : noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      siteName: SITE_NAME,
      title,
      description,
      ...(url && { url }),
      ...(images && { images }),
    },
    twitter: images
      ? { card: "summary_large_image", title, description, images: [{ url: images[0].url, alt: image.alt }] }
      : { card: "summary", title, description },
  };
}
