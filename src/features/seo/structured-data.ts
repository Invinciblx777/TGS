import type { Opening } from "@/features/careers/types";
import { contact, social } from "@/features/navigation/site";
import { absoluteUrl, siteOrigin, SITE_NAME } from "./origin";

/**
 * schema.org data, emitted only where the rendered page shows the same
 * facts. Every builder returns null without a verified origin, and leaves
 * out any fact TGS has not confirmed.
 */

const organizationId = () => `${siteOrigin}/#organization`;

/**
 * Homepage: the confirmed identity only. Name and logo come from the
 * supplied brand files; email, telephone and profiles appear once verified
 * (contact-details.ts, social.ts). The postal address is not included
 * because it is stored as display lines, not a structured address.
 */
export function organizationData() {
  if (!siteOrigin) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/tgs-logo-light.png"),
    ...(contact.email && { email: contact.email }),
    ...(contact.phone && { telephone: contact.phone }),
    ...(social.length > 0 && { sameAs: social.map((profile) => profile.href) }),
  };
}

export type Crumb = { label: string; href: string };

/** Mirrors a visible breadcrumb trail; the current page is the last item. */
export function breadcrumbData(trail: readonly Crumb[], current: string) {
  if (!siteOrigin) return null;
  const items = [...trail.map((crumb) => ({ name: crumb.label, item: absoluteUrl(crumb.href) })), { name: current }];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
  };
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const list = (heading: string, items: readonly string[] | undefined) =>
  items?.length ? `<h3>${escapeHtml(heading)}</h3><ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";

/**
 * JobPosting for a role page. Only when the role is open now, the site can
 * take the application (online intake configured), and TGS has supplied
 * the facts search engines require: date posted and either a work address
 * with country or the countries a remote applicant may work from.
 */
export function jobPostingData(opening: Opening, { open, intakeAvailable }: { open: boolean; intakeAvailable: boolean }) {
  const posting = opening.posting;
  if (!siteOrigin || !open || !intakeAvailable || !posting) return null;
  if (!posting.address && !posting.remoteCountries?.length) return null;

  const description =
    `<p>${escapeHtml(opening.summary)}</p>` +
    list("Responsibilities", opening.responsibilities) +
    list("Requirements", opening.requirements) +
    list("Also welcome", opening.desirable) +
    list("How to apply", opening.howToApply);

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: opening.title,
    description,
    datePosted: posting.datePosted,
    ...(opening.closesAt && { validThrough: opening.closesAt }),
    ...(posting.employmentType?.length && { employmentType: posting.employmentType }),
    hiringOrganization: { "@type": "Organization", "@id": organizationId(), name: SITE_NAME, sameAs: absoluteUrl("/"), logo: absoluteUrl("/brand/tgs-logo-light.png") },
    ...(posting.address && {
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          ...(posting.address.streetAddress && { streetAddress: posting.address.streetAddress }),
          addressLocality: posting.address.locality,
          ...(posting.address.region && { addressRegion: posting.address.region }),
          ...(posting.address.postalCode && { postalCode: posting.address.postalCode }),
          addressCountry: posting.address.country,
        },
      },
    }),
    ...(!posting.address &&
      posting.remoteCountries?.length && {
        jobLocationType: "TELECOMMUTE",
        applicantLocationRequirements: posting.remoteCountries.map((country) => ({ "@type": "Country", name: country })),
      }),
    url: absoluteUrl(`/careers/openings/${opening.slug}`),
    directApply: true,
  };
}
