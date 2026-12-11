import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { socialImage } from "@/features/seo/social";
import { JsonLd } from "@/features/seo/JsonLd";
import { jobPostingData } from "@/features/seo/structured-data";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getPublishedOpening, isOpen, openingHref, publishedOpenings } from "@/features/careers/content";
import { getApplicationIntake } from "@/features/careers/intake";
import { OpeningDetail } from "@/features/careers/OpeningDetail";

type Props = { params: Promise<{ slug: string }> };

/** Only published openings have a page; drafts and unknown slugs are real 404s. */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedOpenings.map((opening) => ({ slug: opening.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const opening = getPublishedOpening((await params).slug);
  if (!opening) return {};
  // A closed role keeps its page (it says so) but leaves search results.
  return pageMetadata({
    title: `${opening.title} · Careers`,
    description: opening.summary,
    path: openingHref(opening),
    noindex: !isOpen(opening),
    image: socialImage("careers", opening.slug),
  });
}

export default async function Page({ params }: Props) {
  const opening = getPublishedOpening((await params).slug);
  if (!opening) notFound();
  // The intake status depends on the time (closing dates) and server configuration.
  await connection();
  const open = isOpen(opening);
  const intakeAvailable = getApplicationIntake() !== null;
  const status = !open ? "closed" : intakeAvailable ? "open" : "unavailable";
  return (
    <main id="main" tabIndex={-1}>
      <OpeningDetail opening={opening} status={status} />
      <JsonLd data={jobPostingData(opening, { open, intakeAvailable })} />
    </main>
  );
}
