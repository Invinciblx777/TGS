import { about, aboutSections } from "@/features/about/content";
import { approach, approachTopics } from "@/features/approach/content";
import { careers, careersSections } from "@/features/careers/content";
import { contactDetails } from "@/features/navigation/contact-details";
import { socialProfiles, type SocialNetwork, type SocialProfile } from "@/features/navigation/social";
import { recognition } from "@/features/recognition/content";
import { publishedServices, serviceHref } from "@/features/services/collection";

/**
 * Single navigation source for the desktop menu, mobile menu and footer.
 *
 * Only destinations with published content are listed. About, Services,
 * Approach, Recognition and Careers appear when their content exists (see
 * each feature's data.ts), with their sections or pages as `children`. The homepage anchors
 * /#philosophy, /#work and /#contact stay in place for older links.
 */
export type NavItem = {
  label: string;
  href: string;
  /** Second-level links: grouped on desktop, a disclosure on phones. */
  children?: readonly NavItem[];
};

function group(label: string, href: string, children: NavItem[]): NavItem {
  return children.length > 0 ? { label, href, children } : { label, href };
}

const aboutItem =
  about &&
  group(
    "About",
    "/about",
    aboutSections(about)
      .filter((section) => section.id !== "services")
      .map((section) => ({ label: section.label, href: `/about#${section.id}` })),
  );

const servicesItem =
  publishedServices.length > 0 &&
  group(
    "Services",
    "/services",
    publishedServices.map((service) => ({ label: service.navLabel ?? service.title, href: serviceHref(service) })),
  );

const approachItem =
  approach &&
  group(
    "Approach",
    "/approach",
    approachTopics.map((topic) => ({ label: topic.label, href: `/approach#${topic.id}` })),
  );

const careersItem =
  careers &&
  group("Careers", "/careers", [
    { label: "Current openings", href: "/careers/openings" },
    ...careersSections(careers).map((section) => ({ label: section.label, href: `/careers#${section.id}` })),
  ]);

const recognitionItem = recognition && { label: "Recognition", href: "/recognition" };

export const primaryNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  aboutItem,
  servicesItem,
  { label: "Projects", href: "/projects" },
  approachItem,
  recognitionItem,
  careersItem,
  // The company story covers philosophy once /about is published.
  !about && { label: "Philosophy", href: "/#philosophy" },
  { label: "Contact", href: "/contact" },
].filter((item): item is NavItem => Boolean(item));

/** Footer-only links (legal and secondary). */
export const footerNav: readonly NavItem[] = [{ label: "Privacy", href: "/privacy" }];

export const enquiryHref = "/contact#enquire";

export const primaryAction: NavItem = {
  label: "Start a project",
  href: enquiryHref,
};

/** Verified contact details; see contact-details.ts. */
export const contact = contactDetails;

/** "+61 3 9000 0000" → "tel:+61390000000" */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

const SOCIAL_HOSTS: Record<SocialNetwork, readonly string[]> = {
  LinkedIn: ["linkedin.com"],
  Instagram: ["instagram.com"],
  Facebook: ["facebook.com"],
  X: ["x.com", "twitter.com"],
  YouTube: ["youtube.com"],
};

/**
 * Fails the build on a profile that is not an https link to its network.
 * Fixture profiles use the reserved .example domain, so they can never
 * point at a real account.
 */
function checkSocial(profiles: readonly SocialProfile[], fixtures: boolean) {
  const seen = new Set<SocialNetwork>();
  for (const profile of profiles) {
    const url = new URL(profile.href);
    const host = url.hostname.replace(/^www\./, "");
    const valid = fixtures
      ? host.endsWith(".example")
      : SOCIAL_HOSTS[profile.network].includes(host) && url.pathname.length > 1;
    if (url.protocol !== "https:" || !valid) {
      throw new Error(`Social profile "${profile.href}" is not an https ${profile.network} profile URL.`);
    }
    if (seen.has(profile.network)) throw new Error(`Duplicate ${profile.network} profile.`);
    seen.add(profile.network);
  }
  return profiles;
}

/** Verified social profiles for the footer; empty until TGS confirms them. */
export const social = checkSocial(socialProfiles.profiles, socialProfiles.source === "fixtures");
