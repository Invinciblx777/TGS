import { notFound } from "next/navigation";
import { getSocialCard, socialCards, socialFile } from "@/features/seo/social";
import { renderSocialCard } from "@/features/seo/social-card";

/**
 * /social/<projects|services|careers>/<slug>.<png|jpg>: the preview for each
 * published record, built at build time. Withdrawn, draft and unknown
 * records have no image (404).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return socialCards.map((card) => ({ kind: card.kind, file: socialFile(card) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ kind: string; file: string }> }) {
  const { kind, file } = await params;
  const card = getSocialCard(kind, file.replace(/\.(png|jpg)$/, ""));
  if (!card || socialFile(card) !== file) notFound();
  return renderSocialCard(card, card.photo ? "jpg" : "png");
}
