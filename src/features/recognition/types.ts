import type { ProjectImage } from "@/features/projects/types";

export type RecognitionKind = "award" | "commendation" | "certification" | "press";

/**
 * One award, certification or piece of coverage. Only entries with
 * `publication: "published"` appear, and only after TGS has verified them
 * against the awarding body's or publication's own record.
 */
export type RecognitionEntry = {
  /** Stable anchor id: lowercase letters, numbers and hyphens. */
  id: string;
  publication: "draft" | "published";
  kind: RecognitionKind;
  /** Year awarded or published; entries are grouped by it. */
  year: number;
  /** Award name or article headline. */
  title: string;
  /** Awarding body or publication. */
  source: string;
  /** Optional detail, e.g. a category or "Shortlisted". */
  category?: string;
  description?: string;
  /** Slug of the related project. Linked only while it is a published case study. */
  project?: string;
  /** Certificate or ceremony photographs, opened in the lightbox. */
  gallery?: readonly ProjectImage[];
  /** Coverage or award page on another site (https). Opens in a new tab. */
  link?: { href: string; label: string };
};

export type RecognitionContent = {
  source: "production" | "fixtures";
  /** h1 of /recognition. */
  title: string;
  intro?: string;
  /** Any order; the page sorts by year, newest first, keeping data order within a year. */
  entries: readonly RecognitionEntry[];
};
