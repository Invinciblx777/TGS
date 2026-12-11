import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { connection } from "next/server";
import { ContactPage } from "@/features/contact/ContactPage";
import { getEnquiryAdapter } from "@/features/contact/delivery";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Tell TGS Construction about your project: what you are planning, where it stands and how to reach you.",
  path: "/contact",
});

export default async function Page() {
  // Delivery configuration is read at request time, so enabling it needs no rebuild.
  await connection();
  return (
    <main id="main" tabIndex={-1}>
      <ContactPage deliveryAvailable={getEnquiryAdapter() !== null} submissionId={crypto.randomUUID()} />
    </main>
  );
}
