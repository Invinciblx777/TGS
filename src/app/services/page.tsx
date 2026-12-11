import { notFound } from "next/navigation";
import { publishedServices } from "@/features/services/collection";
import { serviceIndexMetadata } from "@/features/services/metadata";
import { ServiceIndex } from "@/features/services/ServiceIndex";

export const metadata = serviceIndexMetadata;

/** Without a published service there is nothing useful here: 404, and no menu link. */
export default function ServicesPage() {
  if (publishedServices.length === 0) notFound();
  return (
    <main id="main" tabIndex={-1}>
      <ServiceIndex />
    </main>
  );
}
