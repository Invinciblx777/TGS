import { about } from "@/features/about/content";
import { approach } from "@/features/approach/content";
import { careers, openingHref, openOpenings } from "@/features/careers/content";
import { publishedProjects } from "@/features/projects/collection";
import { recognition } from "@/features/recognition/content";
import { publishedServices, serviceHref } from "@/features/services/collection";

/**
 * Paths for sitemap.xml, using the same records and rules as the routes:
 * a page is listed exactly when it renders and is indexable.
 *
 * Not listed: listed-only and draft projects (no case-study page), closed
 * roles (their page stays but is noindex), /careers/apply (noindex), and
 * filtered or paged project views (reachable from /projects; each view is
 * its own canonical page).
 */
export function discoverablePaths(now: Date = new Date()): string[] {
  return [
    "/",
    ...(about ? ["/about"] : []),
    ...(publishedServices.length > 0 ? ["/services", ...publishedServices.map(serviceHref)] : []),
    "/projects",
    ...publishedProjects.map((project) => `/projects/${project.slug}`),
    ...(approach ? ["/approach"] : []),
    ...(recognition ? ["/recognition"] : []),
    ...(careers ? ["/careers", "/careers/openings", ...openOpenings(now).map(openingHref)] : []),
    "/contact",
    "/privacy",
  ];
}
