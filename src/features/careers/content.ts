import type { SectionIndexItem } from "@/components/ui/SectionIndex";
import { checkVideo } from "@/components/ui/video";
import { careersContent, openingsData } from "@/features/careers/data";
import type { CareersContent, Opening } from "./types";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** ISO 8601 with an explicit offset or Z, so the closing time never depends on the server's time zone. */
const ISO_WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/;

/** Sections of /careers that render, in page order: the contents list and menu read this. */
export function careersSections(content: CareersContent): SectionIndexItem[] {
  return [
    content.pathways && content.pathways.items.length > 0 && { id: "pathways", label: content.pathways.title },
    content.technicians && { id: "technicians", label: content.technicians.title },
    content.benefits && content.benefits.items.length > 0 && { id: "benefits", label: content.benefits.title },
    content.learning && { id: "learning", label: content.learning.title },
    content.culture && ((content.culture.images?.length ?? 0) > 0 || content.culture.video) && {
      id: "culture",
      label: content.culture.title,
    },
    content.people && content.people.stories.length > 0 && { id: "people", label: content.people.title },
  ].filter((item): item is SectionIndexItem => Boolean(item));
}

/** Fails the build on careers content that would show broken links or unconsented material. */
function checkCareers(content: CareersContent | null) {
  if (!content) return null;
  if (!content.title.trim() || content.intro.length === 0) throw new Error("Careers content needs a title and an intro.");

  const images = [
    content.image,
    content.technicians?.image,
    ...(content.culture?.images ?? []),
    ...(content.people?.stories ?? []).map((story) => story.image),
  ];
  for (const image of images) if (image && !image.alt.trim()) throw new Error("Careers images need alt text.");
  for (const story of content.people?.stories ?? []) {
    if (story.consentRecorded !== true) throw new Error(`Employee story "${story.name}" needs recorded consent.`);
  }
  if (content.culture?.video) checkVideo(content.culture.video, "Careers culture");

  // C2: every pathway must lead somewhere that exists.
  const internal = new Set([
    "/careers/openings",
    ...(content.applications.talentCommunity ? ["/careers/apply"] : []),
    ...careersSections(content).map((section) => `/careers#${section.id}`),
  ]);
  for (const pathway of content.pathways?.items ?? []) {
    const external = pathway.href.startsWith("https://");
    if (!external && !internal.has(pathway.href)) {
      throw new Error(`Careers pathway "${pathway.title}" links to "${pathway.href}", which does not exist.`);
    }
  }

  const privacy = content.applications.privacy;
  if (privacy && (!privacy.summary.trim() || !privacy.retention.trim() || privacy.details.length === 0)) {
    throw new Error("Applicant privacy wording needs a summary, a retention statement and details.");
  }
  return content;
}

function checkOpenings(openings: readonly Opening[]) {
  const seen = new Set<string>();
  for (const opening of openings) {
    if (!SLUG.test(opening.slug)) throw new Error(`Opening slug "${opening.slug}" must use lowercase letters, numbers and hyphens.`);
    if (seen.has(opening.slug)) throw new Error(`Duplicate opening slug "${opening.slug}".`);
    seen.add(opening.slug);
    if (!opening.title.trim() || !opening.summary.trim()) throw new Error(`Opening "${opening.slug}" needs a title and summary.`);
    if (opening.responsibilities.length === 0 || opening.requirements.length === 0) {
      throw new Error(`Opening "${opening.slug}" needs responsibilities and requirements.`);
    }
    if (opening.closesAt && (!ISO_WITH_OFFSET.test(opening.closesAt) || Number.isNaN(Date.parse(opening.closesAt)))) {
      throw new Error(`Opening "${opening.slug}" closesAt must be ISO 8601 with an offset, e.g. 2027-02-28T23:59:00+04:00.`);
    }
    const posting = opening.posting;
    if (posting) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(posting.datePosted) || Number.isNaN(Date.parse(posting.datePosted))) {
        throw new Error(`Opening "${opening.slug}" posting.datePosted must be a date: YYYY-MM-DD.`);
      }
      const countries = [posting.address?.country, ...(posting.remoteCountries ?? [])].filter((c) => c !== undefined);
      if (countries.length === 0) throw new Error(`Opening "${opening.slug}" posting needs an address or remote countries.`);
      if (countries.some((c) => !/^[A-Z]{2}$/.test(c))) {
        throw new Error(`Opening "${opening.slug}" posting countries must be ISO 3166-1 alpha-2 codes, e.g. "AU".`);
      }
      if (posting.address && !posting.address.locality.trim()) throw new Error(`Opening "${opening.slug}" posting address needs a locality.`);
    }
  }
  return openings;
}

/** Approved careers content, or null: then every careers route is a 404. */
export const careers = checkCareers(careersContent);

/** Published openings (open or closed). Only these slugs have a page. */
export const publishedOpenings: readonly Opening[] = careers
  ? checkOpenings(openingsData).filter((opening) => opening.publication === "published")
  : [];

/** Open for applications at `now`: not closed and before its closing time. */
export function isOpen(opening: Opening, now: Date = new Date()) {
  return opening.status === "open" && (!opening.closesAt || now.getTime() < Date.parse(opening.closesAt));
}

/** Openings currently taking applications, in data order. */
export function openOpenings(now: Date = new Date()): Opening[] {
  return publishedOpenings.filter((opening) => isOpen(opening, now));
}

export function getPublishedOpening(slug: string): Opening | undefined {
  return publishedOpenings.find((opening) => opening.slug === slug);
}

export function openingHref(opening: Pick<Opening, "slug">) {
  return `/careers/openings/${opening.slug}`;
}

export function applyHref(opening?: Pick<Opening, "slug">) {
  return opening ? `/careers/apply?role=${opening.slug}` : "/careers/apply";
}

const DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "2027-02-28T23:59:00+04:00" → "28 February 2027": the date as written, whatever the server's zone. */
export function closingDate(closesAt: string) {
  return DATE.format(new Date(`${closesAt.slice(0, 10)}T12:00:00Z`));
}

/** "Location · Arrangement · Type", from the fields that are supplied. */
export function openingFacts(opening: Opening): string[] {
  return [opening.location, opening.workArrangement, opening.employmentType].filter((fact): fact is string => Boolean(fact));
}
