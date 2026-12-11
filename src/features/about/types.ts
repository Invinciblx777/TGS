import type { Video } from "@/components/ui/video";
import type { ProjectImage } from "@/features/projects/types";

export type Milestone = {
  /** Four-digit year, e.g. "2004". Milestones must be in chronological order. */
  year: string;
  title: string;
  description?: string;
};

export type CompanyValue = {
  name: string;
  description: string;
};

/** One approved community programme (A7). */
export type CommunityInitiative = {
  title: string;
  description: string;
  /** Partner organisation, named only with its agreement. */
  partner?: string;
  /** Photograph with consent from everyone recognisable in it. */
  image?: ProjectImage;
  /** The partner's or programme's own page (https). Opens in a new tab. */
  link?: { href: string; label: string };
};

/**
 * The company story at /about. Every section except the opening is
 * optional: leave one out and it disappears from the page, its contents
 * list and the menu. Section anchors are fixed:
 *   #services   what we do (filled from the services collection)
 *   #mission    mission and vision
 *   #philosophy philosophy
 *   #values     values
 *   #community  community initiatives (only with an approved programme)
 *   #history    milestones
 */
export type AboutContent = {
  source: "production" | "fixtures";
  /** h1: one line on who TGS is. */
  title: string;
  /** Company overview, one to three paragraphs. */
  overview: readonly string[];
  /** Lead photograph under the opening. */
  image?: ProjectImage;
  /** One sentence above the list of disciplines (#services). */
  servicesIntro?: string;
  mission?: {
    mission: string;
    vision?: string;
  };
  philosophy?: {
    title: string;
    body: readonly string[];
    /** Up to three photographs, shown as a staggered row on wider screens. */
    images?: readonly ProjectImage[];
  };
  values?: {
    title: string;
    intro?: string;
    items: readonly CompanyValue[];
  };
  community?: {
    title: string;
    intro?: string;
    initiatives: readonly CommunityInitiative[];
    /** Optional film about the programme, loaded only when played. */
    video?: Video;
  };
  history?: {
    title: string;
    intro?: string;
    milestones: readonly Milestone[];
  };
};
