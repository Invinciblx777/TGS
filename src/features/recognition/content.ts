import { getPublishedProject } from "@/features/projects/collection";
import type { Project } from "@/features/projects/types";
import { recognitionContent } from "@/features/recognition/data";
import type { RecognitionContent, RecognitionEntry, RecognitionKind } from "./types";

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Fails the build on entries that would break anchors, links or the lightbox. */
function check(content: RecognitionContent | null) {
  if (!content) return null;
  const seen = new Set<string>();
  for (const entry of content.entries) {
    if (!ID.test(entry.id)) throw new Error(`Recognition id "${entry.id}" must use lowercase letters, numbers and hyphens.`);
    if (seen.has(entry.id)) throw new Error(`Duplicate recognition id "${entry.id}".`);
    seen.add(entry.id);
    if (!Number.isInteger(entry.year) || entry.year < 1900 || entry.year > 2100) {
      throw new Error(`Recognition "${entry.id}" needs a four-digit year.`);
    }
    if (!entry.title.trim() || !entry.source.trim()) throw new Error(`Recognition "${entry.id}" needs a title and a source.`);
    if (entry.link && new URL(entry.link.href).protocol !== "https:") {
      throw new Error(`Recognition "${entry.id}" link must use https.`);
    }
    for (const image of entry.gallery ?? []) {
      if (!image.alt.trim()) throw new Error(`Recognition "${entry.id}" has an image without alt text.`);
    }
  }
  return content;
}

const content = check(recognitionContent);

const published = (content?.entries ?? []).filter((entry) => entry.publication === "published");

/** The recognition page content, or null when nothing is published. */
export const recognition: (RecognitionContent & { entries: readonly RecognitionEntry[] }) | null =
  content && published.length > 0 ? { ...content, entries: published } : null;

export type RecognitionYear = { year: number; id: string; entries: RecognitionEntry[] };

/** Published entries grouped by year, newest first. */
export function recognitionYears(entries: readonly RecognitionEntry[]): RecognitionYear[] {
  const years = [...new Set(entries.map((entry) => entry.year))].sort((a, b) => b - a);
  return years.map((year) => ({
    year,
    id: `year-${year}`,
    entries: entries.filter((entry) => entry.year === year),
  }));
}

/** The related case study, only when it is published. */
export function relatedProject(entry: RecognitionEntry): Project | undefined {
  return entry.project ? getPublishedProject(entry.project) : undefined;
}

export const KIND_LABEL: Record<RecognitionKind, string> = {
  award: "Award",
  commendation: "Commendation",
  certification: "Certification",
  press: "Press",
};
