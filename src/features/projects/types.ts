import type { StaticImageData } from "next/image";

export type ProjectStatus = "ongoing" | "completed" | "upcoming";

/**
 * draft     – nowhere on the site; its URL returns 404.
 * listed    – card on the index and homepage, without a case-study page.
 * published – card links to a case-study page at /projects/<slug>.
 */
export type Publication = "draft" | "listed" | "published";

export type ProjectImage = {
  /** Static import, so width, height and blur placeholder come from the file. */
  src: StaticImageData;
  /** Describe what the photograph shows. Never "image of…". */
  alt: string;
  /** Optional caption shown under the image in the gallery and lightbox. */
  caption?: string;
  /**
   * CSS object-position used whenever the image is cropped (cards, the
   * detail hero, the gallery and the phone crop). Defaults to "50% 50%".
   */
  focus?: string;
  /**
   * TGS confirms this photograph may be used in social previews (shared
   * links). Without it, previews use the branded card instead.
   */
  clearedForSharing?: true;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type Project = {
  /** URL segment: lowercase letters, numbers and hyphens. */
  slug: string;
  title: string;
  status: ProjectStatus;
  publication: Publication;
  /** Shown in the homepage featured-work section for its status. */
  featured?: boolean;
  /** Completion year (completed) or expected year (ongoing, upcoming). Verified only. */
  year?: number;
  /** One-sentence statement for the case study and page description. */
  summary: string;
  /** Case-study paragraphs. */
  body: readonly string[];
  /** Verified scope delivered by TGS. */
  scope: readonly string[];
  /** Verified metadata such as location, sector, client or architect. */
  facts: readonly ProjectFact[];
  cover: ProjectImage;
  gallery: readonly ProjectImage[];
};

export type ProjectCollection = {
  /** "fixtures" only in the test build (see next.config.ts). */
  source: "production" | "fixtures";
  /** Display order for every view: index, homepage and previous/next. */
  projects: readonly Project[];
};
