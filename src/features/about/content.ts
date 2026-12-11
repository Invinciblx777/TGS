import type { SectionIndexItem } from "@/components/ui/SectionIndex";
import { checkVideo } from "@/components/ui/video";
import { aboutContent } from "@/features/about/data";
import { publishedServices } from "@/features/services/collection";
import type { AboutContent } from "./types";

function check(content: AboutContent | null) {
  if (!content) return null;
  if (!content.title.trim() || content.overview.length === 0) {
    throw new Error("About content needs a title and an overview.");
  }
  const milestones = content.history?.milestones ?? [];
  milestones.forEach((m, i) => {
    if (!/^\d{4}$/.test(m.year)) throw new Error(`Milestone year "${m.year}" must be four digits.`);
    if (i > 0 && m.year < milestones[i - 1].year) {
      throw new Error(`Milestones must be in chronological order ("${m.year}" follows "${milestones[i - 1].year}").`);
    }
  });
  for (const initiative of content.community?.initiatives ?? []) {
    if (initiative.link && new URL(initiative.link.href).protocol !== "https:") {
      throw new Error(`Community link "${initiative.link.href}" must use https.`);
    }
  }
  if (content.community?.video) checkVideo(content.community.video, "About community");
  const communityImages = (content.community?.initiatives ?? []).map((initiative) => initiative.image);
  for (const image of [content.image, ...(content.philosophy?.images ?? []), ...communityImages]) {
    if (image && !image.alt.trim()) throw new Error("About images need alt text.");
  }
  return content;
}

/** Approved company story, or null when none is approved yet. */
export const about = check(aboutContent);

/** Sections of /about that render, in page order: the contents list and menu read this. */
export function aboutSections(content: AboutContent): SectionIndexItem[] {
  return [
    publishedServices.length > 0 && { id: "services", label: "What we do" },
    content.mission && { id: "mission", label: content.mission.vision ? "Mission and vision" : "Mission" },
    content.philosophy && { id: "philosophy", label: "Philosophy" },
    content.values && content.values.items.length > 0 && { id: "values", label: "Values" },
    content.community && content.community.initiatives.length > 0 && { id: "community", label: "Community" },
    content.history && content.history.milestones.length > 0 && { id: "history", label: "History" },
  ].filter((item): item is SectionIndexItem => Boolean(item));
}
