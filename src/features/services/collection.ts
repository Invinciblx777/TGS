import { getPublishedProject } from "@/features/projects/collection";
import type { Project } from "@/features/projects/types";
import { serviceCollection } from "@/features/services/data";
import type { Service } from "./types";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Fails the build on records that would break routes or views. */
function check(services: readonly Service[]) {
  const seen = new Set<string>();
  for (const service of services) {
    if (!SLUG.test(service.slug)) {
      throw new Error(`Service slug "${service.slug}" must use lowercase letters, numbers and hyphens.`);
    }
    if (seen.has(service.slug)) throw new Error(`Duplicate service slug "${service.slug}".`);
    seen.add(service.slug);
    for (const image of [service.image, service.detailImage]) {
      if (image && !image.alt.trim()) throw new Error(`Service "${service.slug}" has an image without alt text.`);
    }
  }
  return services;
}

const services = check(serviceCollection.services);

export const servicesUseFixtures = serviceCollection.source === "fixtures";

/** Published disciplines, in collection order. */
export const publishedServices: readonly Service[] = services.filter((s) => s.publication === "published");

export const servicesIntro = serviceCollection.intro;
export const workingPractices = serviceCollection.workingPractices;

export function serviceHref(service: Pick<Service, "slug">) {
  return `/services/${service.slug}`;
}

export function getPublishedService(slug: string): Service | undefined {
  return publishedServices.find((s) => s.slug === slug);
}

/** Approved example projects that have a case study to link to. */
export function getRelatedProjects(service: Service): Project[] {
  return (service.relatedProjects ?? [])
    .map((slug) => getPublishedProject(slug))
    .filter((project): project is Project => project !== undefined);
}

/** The other published disciplines, for onward links from a service page. */
export function getOtherServices(slug: string): Service[] {
  return publishedServices.filter((s) => s.slug !== slug);
}
