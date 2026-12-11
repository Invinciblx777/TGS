import { publishedOpenings } from "@/features/careers/content";
import { publishedProjects } from "@/features/projects/collection";
import type { ProjectImage } from "@/features/projects/types";
import { publishedServices } from "@/features/services/collection";

/**
 * Social preview images (1200 × 630). Every published case study, service
 * and opening has one, built from the same records that decide whether its
 * page exists, so withdrawing a record removes its preview in the same
 * build (the image URL then returns 404).
 *
 * A photograph is used only when its record marks it `clearedForSharing`;
 * otherwise the card is branded: the TGS logo and the page title on ink.
 */
export type SocialKind = "projects" | "services" | "careers";

export type SocialCard = {
  kind: SocialKind;
  slug: string;
  title: string;
  /** Small label above the title, e.g. "Project". */
  eyebrow: string;
  photo?: ProjectImage;
};

export type SocialImageRef = { path: string; alt: string; type: "image/png" | "image/jpeg" };

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export const DEFAULT_SOCIAL_IMAGE: SocialImageRef = {
  path: "/social/default.png",
  alt: "TGS Construction logo with the words “Built true.” on a dark background.",
  type: "image/png",
};

/** Photographic cards are JPEG; branded cards are PNG. */
export const socialFile = (card: SocialCard) => `${card.slug}.${card.photo ? "jpg" : "png"}`;

const shareable = (image?: ProjectImage) => (image?.clearedForSharing ? image : undefined);

export const socialCards: readonly SocialCard[] = [
  ...publishedProjects.map((p) => ({ kind: "projects" as const, slug: p.slug, title: p.title, eyebrow: "Project", photo: shareable(p.cover) })),
  ...publishedServices.map((s) => ({ kind: "services" as const, slug: s.slug, title: s.title, eyebrow: "Service", photo: shareable(s.image) })),
  ...publishedOpenings.map((o) => ({ kind: "careers" as const, slug: o.slug, title: o.title, eyebrow: "Careers at TGS" })),
];

export function getSocialCard(kind: string, slug: string) {
  return socialCards.find((card) => card.kind === kind && card.slug === slug);
}

/** The preview for a record's page; falls back to the default card if the record has none. */
export function socialImage(kind: SocialKind, slug: string): SocialImageRef {
  const card = getSocialCard(kind, slug);
  if (!card) return DEFAULT_SOCIAL_IMAGE;
  return {
    path: `/social/${kind}/${socialFile(card)}`,
    type: card.photo ? "image/jpeg" : "image/png",
    alt: card.photo
      ? `${card.photo.alt} With the TGS Construction logo and the title “${card.title}”.`
      : `TGS Construction logo with the title “${card.title}” on a dark background.`,
  };
}
