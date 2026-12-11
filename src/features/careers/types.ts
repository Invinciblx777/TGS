import type { Video } from "@/components/ui/video";
import type { ProjectImage } from "@/features/projects/types";

/** A route into TGS for a type of applicant (C2). */
export type Pathway = {
  title: string;
  description: string;
  /**
   * Where it leads. Internal: /careers/openings, /careers/apply (only with
   * the talent community enabled) or /careers#<section> for a section that
   * renders. External: an https page TGS has checked exists.
   */
  href: string;
  /** Link text, e.g. "See current openings". */
  action: string;
};

export type Benefit = {
  name: string;
  description: string;
};

/** A real, consented employee story (C5). */
export type EmployeeStory = {
  name: string;
  role: string;
  quote: string;
  /** Optional longer account, one paragraph per item. */
  story?: readonly string[];
  /** Portrait with the person's consent. */
  image?: ProjectImage;
  /** Must be true: the person approved this text and image for the website. */
  consentRecorded: true;
};

/** TGS-approved applicant privacy and retention wording (required for online applications). */
export type ApplicantPrivacy = {
  /** One sentence beside the form: who receives the application and why. */
  summary: string;
  /** How long applications and résumés are kept, e.g. "We delete unsuccessful applications after 6 months." */
  retention: string;
  /** Full notice, shown on /privacy#applications. */
  details: readonly string[];
};

/**
 * The careers landing page. Every section is optional: one left out
 * disappears from the page, its contents list and the menu. Section
 * anchors are fixed:
 *   #pathways     where applicants fit
 *   #technicians  technician and trade roles
 *   #benefits     employee benefits
 *   #learning     learning and development
 *   #culture      culture photography and video
 *   #people       employee stories
 */
export type CareersContent = {
  source: "production" | "fixtures";
  /** h1. */
  title: string;
  intro: readonly string[];
  image?: ProjectImage;
  pathways?: { title: string; intro?: string; items: readonly Pathway[] };
  technicians?: { title: string; body: readonly string[]; roles?: readonly string[]; image?: ProjectImage };
  benefits?: { title: string; intro?: string; items: readonly Benefit[] };
  learning?: { title: string; body: readonly string[]; items?: readonly Benefit[] };
  culture?: { title: string; intro?: string; images?: readonly ProjectImage[]; video?: Video };
  people?: { title: string; intro?: string; stories: readonly EmployeeStory[] };
  applications: {
    /** TGS accepts general applications without a specific opening. */
    talentCommunity: boolean;
    /** Approved wording; online applications stay off without it. */
    privacy?: ApplicantPrivacy;
  };
};

/**
 * draft     – nowhere on the site; its URL returns 404.
 * published – listed while open; its page stays reachable after it closes.
 */
export type OpeningPublication = "draft" | "published";

export type Opening = {
  /** Stable URL segment: lowercase letters, numbers and hyphens. Never reuse one. */
  slug: string;
  title: string;
  publication: OpeningPublication;
  /** "closed" ends intake now; `closesAt` ends it at a set time. */
  status: "open" | "closed";
  /** ISO 8601 time with offset, e.g. "2027-02-28T23:59:00+04:00". */
  closesAt?: string;
  location?: string;
  /** e.g. "On site", "Hybrid". Shown only when supplied. */
  workArrangement?: string;
  /** e.g. "Full time, permanent". Shown only when supplied. */
  employmentType?: string;
  team?: string;
  /** One or two sentences: what the role is for. */
  summary: string;
  responsibilities: readonly string[];
  requirements: readonly string[];
  desirable?: readonly string[];
  /** Steps or notes on applying, e.g. what to include. */
  howToApply?: readonly string[];
  /**
   * Verified facts for search engines' job listings (schema.org JobPosting).
   * Without them the role page still works; it just carries no JobPosting
   * data. The data also needs online applications to be switched on.
   */
  posting?: JobPostingFacts;
};

export type JobEmploymentType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACTOR"
  | "TEMPORARY"
  | "INTERN"
  | "VOLUNTEER"
  | "PER_DIEM"
  | "OTHER";

export type JobPostingFacts = {
  /** Date the role was first advertised: YYYY-MM-DD. */
  datePosted: string;
  /** Where the work is done. `country` is an ISO 3166-1 alpha-2 code, e.g. "AU". */
  address?: { streetAddress?: string; locality: string; region?: string; postalCode?: string; country: string };
  /** For a fully remote role instead of `address`: countries applicants may work from (ISO codes). */
  remoteCountries?: readonly string[];
  employmentType?: readonly JobEmploymentType[];
};
