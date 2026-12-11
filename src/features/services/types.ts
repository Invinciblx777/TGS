import type { DisclosureItem } from "@/components/ui/Disclosure";
import type { ProjectImage } from "@/features/projects/types";

/**
 * draft     – nowhere on the site; its URL returns 404.
 * published – listed on /services, in the menu, on the homepage and on
 *             /about, with a page at /services/<slug>.
 */
export type ServicePublication = "draft" | "published";

export type ServiceArea = {
  /** e.g. "Mechanical" within MEP, or "Earthworks" within civil. */
  title: string;
  description?: string;
  items?: readonly string[];
};

export type Service = {
  /** URL segment: lowercase letters, numbers and hyphens. */
  slug: string;
  /** Full name, used as the page heading. */
  title: string;
  /** Shorter name for the menu, if the title is long. */
  navLabel?: string;
  publication: ServicePublication;
  /** One sentence: the index entry, menu teaser and meta description. */
  summary: string;
  /** Opening statement on the service page (section-heading scale). */
  statement: string;
  /** What the discipline covers. */
  areas: readonly ServiceArea[];
  /** How TGS contributes: paragraphs. */
  contribution: readonly string[];
  image?: ProjectImage;
  /** Second photograph beside the contribution text (optional). */
  detailImage?: ProjectImage;
  /**
   * Slugs of projects TGS has approved as examples of this discipline.
   * Only published case studies are shown; others are ignored.
   */
  relatedProjects?: readonly string[];
  /** Heading of the closing enquiry block, e.g. "Planning civil works?". */
  enquiryPrompt?: string;
};

export type ServiceCollection = {
  source: "production" | "fixtures";
  /** Optional sentence for the /services intro. */
  intro?: string;
  services: readonly Service[];
  /**
   * "How we work" (feature map P7): ways of working shared by all
   * disciplines, shown as disclosures. Leave empty to omit the section.
   */
  workingPractices: readonly DisclosureItem[];
};
