import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedService, publishedServices } from "@/features/services/collection";
import { serviceMetadata } from "@/features/services/metadata";
import { ServiceDetail } from "@/features/services/ServiceDetail";

type Props = { params: Promise<{ discipline: string }> };

/** Only published services exist; every other slug is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedServices.map((service) => ({ discipline: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getPublishedService((await params).discipline);
  return service ? serviceMetadata(service) : {};
}

export default async function ServicePage({ params }: Props) {
  const service = getPublishedService((await params).discipline);
  if (!service) notFound();
  return (
    <main id="main" tabIndex={-1}>
      <ServiceDetail service={service} />
    </main>
  );
}
