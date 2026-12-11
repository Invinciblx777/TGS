import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { socialImage } from "@/features/seo/social";
import { listedProjects } from "./collection";
import { filterLabel, filterProjects, listHref, paginate, type ListQuery } from "./filters";
import type { Project } from "./types";

/**
 * Canonical rules for the projects index:
 * - Each valid filter and page is its own canonical, shareable page
 *   (/projects, /projects?status=completed, /projects?status=completed&page=2),
 *   so later pages of results stay reachable and indexable.
 * - Unrecognised values (?status=foo, ?page=x) render the normalised view,
 *   point their canonical at it and are noindex.
 * - A page past the end, or a filter with no projects, is noindex with no canonical.
 */
export function projectListMetadata(query: ListQuery): Metadata {
  const base = query.status === "all" ? "Projects" : `${filterLabel(query.status)} projects`;
  const result = paginate(filterProjects(listedProjects, query.status), query.page);
  const title = query.page > 1 ? `${base} — page ${query.page}` : base;
  const irregular = query.ignoredStatus !== undefined || query.ignoredPage !== undefined;
  const empty = result.outOfRange || (result.total === 0 && listedProjects.length > 0);
  const lead =
    query.status === "all"
      ? "Projects by TGS Construction: work in progress and completed, with scope and photography."
      : `${filterLabel(query.status)} projects by TGS Construction, with scope and photography.`;
  return pageMetadata({
    title,
    description: result.totalPages > 1 && !result.outOfRange ? `${lead} Page ${query.page} of ${result.totalPages}.` : lead,
    path: listHref(query.status, query.page),
    noindex: irregular || empty,
    canonical: !empty,
  });
}

export function projectMetadata(project: Project): Metadata {
  return pageMetadata({
    title: `${project.title} · Projects`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: socialImage("projects", project.slug),
    type: "article",
  });
}
