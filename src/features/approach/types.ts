import type { DisclosureItem } from "@/components/ui/Disclosure";
import type { ProjectImage } from "@/features/projects/types";

/**
 * Topic ids double as the anchors on /approach (/approach#safety…), so
 * they are fixed here and must not change once published.
 */
export const TOPIC_IDS = [
  "quality",
  "craftsmanship",
  "safety",
  "delivery",
  "technology",
  "innovation",
  "sustainability",
  "integration",
  "ideas",
] as const;

export type TopicId = (typeof TOPIC_IDS)[number];

/**
 * Topics that describe something TGS may not have: in-house integration
 * (own supply, fabrication or plant) and an ideas/improvement programme.
 * They render only with `confirmedByTGS: true`.
 */
export const CONDITIONAL_TOPICS: readonly TopicId[] = ["integration", "ideas"];

export type ApproachTopic = {
  id: TopicId;
  /** Section heading, e.g. "Health, safety, security and environment". */
  title: string;
  /** Short name for the contents list and menu, e.g. "Safety". */
  label: string;
  publication: "draft" | "published";
  /** Required for conditional topics (see CONDITIONAL_TOPICS). */
  confirmedByTGS?: boolean;
  /** Opening sentence: also used by the homepage approach teaser. */
  statement: string;
  body: readonly string[];
  /** Supporting detail, shown as disclosures. */
  details?: readonly DisclosureItem[];
  image?: ProjectImage;
};

export type ApproachContent = {
  source: "production" | "fixtures";
  /** h1 of /approach. */
  title: string;
  intro: readonly string[];
  topics: readonly ApproachTopic[];
};
