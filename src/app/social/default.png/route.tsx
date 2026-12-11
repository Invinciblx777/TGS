import { renderSocialCard } from "@/features/seo/social-card";

/** Default social preview (1200 × 630), built once at build time. */
export const dynamic = "force-static";

export function GET() {
  return renderSocialCard("default");
}
