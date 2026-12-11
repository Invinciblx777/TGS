import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { socialImage } from "@/features/seo/social";
import { serviceHref, servicesIntro } from "./collection";
import type { Service } from "./types";

export const serviceIndexMetadata: Metadata = pageMetadata({
  title: "Services",
  description: servicesIntro ?? "The disciplines TGS Construction delivers: what each covers and how to start a project.",
  path: "/services",
});

export function serviceMetadata(service: Service): Metadata {
  return pageMetadata({
    title: `${service.title} · Services`,
    description: service.summary,
    path: serviceHref(service),
    image: socialImage("services", service.slug),
  });
}
