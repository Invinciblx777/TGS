import { collection } from "@/features/projects/data";
import type { Project, ProjectStatus } from "./types";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Fails the build on records that would break routes or views. */
function checkCollection(projects: readonly Project[]) {
  const seen = new Set<string>();
  for (const project of projects) {
    if (!SLUG.test(project.slug)) {
      throw new Error(`Project slug "${project.slug}" must use lowercase letters, numbers and hyphens.`);
    }
    if (seen.has(project.slug)) throw new Error(`Duplicate project slug "${project.slug}".`);
    seen.add(project.slug);
    if (!project.cover.alt.trim()) throw new Error(`Project "${project.slug}" cover needs alt text.`);
  }
  return projects;
}

const projects = checkCollection(collection.projects);

export const usesFixtures = collection.source === "fixtures";

/** Projects that appear on the index and homepage (listed or published). */
export const listedProjects: readonly Project[] = projects.filter((p) => p.publication !== "draft");

/** Projects with a case-study page. */
export const publishedProjects: readonly Project[] = listedProjects.filter(
  (p) => p.publication === "published",
);

export function isPublished(project: Project) {
  return project.publication === "published";
}

export function getPublishedProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}

/** Previous and next case studies in collection order, wrapping at the ends. */
export function getAdjacentProjects(slug: string) {
  const index = publishedProjects.findIndex((p) => p.slug === slug);
  if (index === -1 || publishedProjects.length < 2) return { previous: undefined, next: undefined };
  const count = publishedProjects.length;
  return {
    previous: publishedProjects[(index - 1 + count) % count],
    next: publishedProjects[(index + 1) % count],
  };
}

/** Up to three projects per status for the homepage, featured ones first. */
export function getFeaturedProjects(status: ProjectStatus, limit = 3): Project[] {
  const ofStatus = listedProjects.filter((p) => p.status === status);
  const featured = ofStatus.filter((p) => p.featured);
  return (featured.length ? featured : ofStatus).slice(0, limit);
}

const STATUS_LABEL: Record<ProjectStatus, string> = {
  ongoing: "Ongoing",
  completed: "Completed",
  upcoming: "Upcoming",
};

export function statusLabel(project: Pick<Project, "status" | "year">) {
  const label = STATUS_LABEL[project.status];
  return project.year ? `${label} ${project.year}` : label;
}
