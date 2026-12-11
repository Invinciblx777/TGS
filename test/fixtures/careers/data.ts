/**
 * TEST FIXTURES: synthetic careers content and openings for the test build.
 *
 * Aliased over src/features/careers/data.ts when TGS_TEST_BUILD=1. Nothing
 * here is a TGS role, benefit or person: every text says "Fixture", the
 * stories are invented, and the site shows a test-build banner.
 *
 * Coverage:
 * - fixture-site-engineer: open, closing date in 2030, every field
 * - fixture-estimator: open, no closing date, optional facts left out
 * - fixture-project-manager: published but closed (status), page says so
 * - fixture-quantity-surveyor: published, closing date passed, page says so
 * - fixture-draft-role: draft, must 404
 *
 * Runtime switches for test runs (read when the server starts):
 * - TGS_TEST_ZERO_OPENINGS=1 removes every opening (zero-openings state)
 * - TGS_TEST_CLOSED_OPENINGS=slug,slug closes those roles, as if TGS had
 *   closed them after an applicant opened the form
 */
import type { CareersContent, Opening } from "@/features/careers/types";
import poster from "../projects/images/steel-tower.jpg";
import concreteStair from "../projects/images/concrete-stair.jpg";
import concreteWall from "../projects/images/concrete-wall.jpg";
import rebarDetail from "../projects/images/rebar-detail.jpg";
import steelFrame from "../projects/images/steel-frame.jpg";
import steelFrameDetail from "../projects/images/steel-frame-detail.jpg";
import timberBeam from "../projects/images/timber-beam.jpg";
import timberCeiling from "../projects/images/timber-ceiling.jpg";
import captions from "./media/fixture-film.vtt";
import film from "./media/fixture-film.webm";

export const careersContent: CareersContent = {
  source: "fixtures",
  title: "Fixture: build a career with us",
  intro: [
    "Fixture copy: one sentence on why people join TGS, standing in for approved employer copy.",
    "Fixture copy: a second paragraph, so the contents list sits below a realistic amount of text.",
  ],
  image: { src: steelFrame, alt: "Aerial view of a long, low steel portal frame on a levelled sand site.", focus: "55% 55%" },
  pathways: {
    title: "Where do you fit?",
    intro: "Fixture copy: three routes in, each leading to a page that exists.",
    items: [
      { title: "Experienced professionals", description: "Fixture copy: engineers, estimators and managers.", href: "/careers/openings", action: "See current openings" },
      { title: "Technicians and trades", description: "Fixture copy: site technicians and skilled trades.", href: "/careers#technicians", action: "Technician roles" },
      { title: "Life at TGS", description: "Fixture copy: what working here is like, from the people who do.", href: "/careers#people", action: "Read their stories" },
    ],
  },
  technicians: {
    title: "Fixture: technicians and trades",
    body: ["Fixture copy: this paragraph stands in for how TGS describes technician careers."],
    roles: ["Fixture role: site technician", "Fixture role: steel fixer", "Fixture role: formwork carpenter"],
    image: { src: rebarDetail, alt: "Close view of tied reinforcing bars inside a timber form edge." },
  },
  benefits: {
    title: "Fixture: what we offer",
    intro: "Fixture copy: placeholder benefits; real ones need TGS confirmation.",
    items: [
      { name: "Fixture benefit one", description: "Fixture copy: one or two sentences describing the benefit." },
      { name: "Fixture benefit two", description: "Fixture copy: one or two sentences describing the benefit." },
      { name: "Fixture benefit three", description: "Fixture copy: one or two sentences describing the benefit." },
    ],
  },
  learning: {
    title: "Fixture: learning and development",
    body: ["Fixture copy: how TGS trains and develops its people."],
    items: [
      { name: "Fixture programme A", description: "Fixture copy: a short description." },
      { name: "Fixture programme B", description: "Fixture copy: a short description." },
    ],
  },
  culture: {
    title: "Fixture: life on our sites",
    intro: "Fixture copy: culture photography would show TGS people, with their consent.",
    images: [
      { src: timberCeiling, alt: "Cedar tongue-and-groove ceiling crossed by dark timber beams.", caption: "Fixture image" },
      { src: concreteStair, alt: "Underside of a cast concrete stair flight, lit from openings above.", caption: "Fixture image" },
      { src: timberBeam, alt: "A dark timber beam meeting a boarded cedar ceiling.", caption: "Fixture image" },
    ],
    video: {
      title: "Fixture film: a day on site",
      duration: "0:09",
      poster: { src: poster, alt: "Looking up at a multi-storey steel frame with a tower crane against blue sky." },
      source: {
        kind: "file",
        src: film,
        type: "video/webm",
        captions: { src: captions, srclang: "en", label: "English" },
      },
      transcript: ["Fixture transcript: this is a synthetic clip for the TGS test build. It is not TGS footage."],
    },
  },
  people: {
    title: "Fixture: in their words",
    intro: "Fixture copy: real stories need each person's approval of the text and photograph.",
    stories: [
      {
        name: "Fixture Person A",
        role: "Fixture site engineer",
        quote: "Fixture quote: a sentence about the work, standing in for an approved testimonial.",
        story: ["Fixture copy: a short paragraph of story."],
        image: { src: concreteWall, alt: "Smooth concrete wall with a regular grid of tie holes." },
        consentRecorded: true,
      },
      {
        name: "Fixture Person B",
        role: "Fixture estimator",
        quote: "Fixture quote: a second story, so the carousel controls have something to move to.",
        image: { src: steelFrameDetail, alt: "Close aerial view of steel rafters and purlins meeting at a ridge." },
        consentRecorded: true,
      },
      {
        name: "Fixture Person C",
        role: "Fixture apprentice",
        quote: "Fixture quote: a third story without a photograph.",
        consentRecorded: true,
      },
    ],
  },
  applications: {
    talentCommunity: true,
    privacy: {
      summary: "Fixture wording: we use these details only to assess your application.",
      retention: "Fixture wording: unsuccessful applications are deleted after 6 months.",
      details: ["Fixture wording: this paragraph stands in for TGS's approved applicant privacy notice."],
    },
  },
};

const openings: Opening[] = [
  {
    slug: "fixture-site-engineer",
    title: "Fixture: site engineer",
    publication: "published",
    status: "open",
    closesAt: "2030-01-31T23:59:00+04:00",
    location: "Fixture City",
    workArrangement: "On site",
    employmentType: "Full time, permanent",
    team: "Fixture civil team",
    summary: "Fixture copy: set out and check the works on a fixture project, from groundworks to handover.",
    responsibilities: [
      "Fixture: set out the works from the drawings.",
      "Fixture: check levels and dimensions before each pour.",
      "Fixture: keep site records up to date.",
    ],
    requirements: [
      "Fixture: a degree in civil engineering or equivalent experience.",
      "Fixture: two years on site.",
    ],
    desirable: ["Fixture: experience with total stations."],
    howToApply: ["Fixture copy: attach a résumé that lists the projects you have worked on."],
    // Synthetic JobPosting facts: this role exercises structured data.
    // The estimator role has none, so its page carries no JobPosting.
    posting: {
      datePosted: "2026-12-01",
      address: { locality: "Fixture City", region: "Fixture Region", country: "AU" },
      employmentType: ["FULL_TIME"],
    },
  },
  {
    slug: "fixture-estimator",
    title: "Fixture: estimator",
    publication: "published",
    status: "open",
    location: "Fixture City",
    summary: "Fixture copy: price fixture packages of work. No closing date, arrangement or type is supplied.",
    responsibilities: ["Fixture: measure quantities from drawings.", "Fixture: prepare tender prices."],
    requirements: ["Fixture: three years of estimating experience."],
  },
  {
    slug: "fixture-project-manager",
    title: "Fixture: project manager",
    publication: "published",
    status: "closed",
    location: "Fixture City",
    employmentType: "Full time",
    summary: "Fixture copy: a role that TGS has closed. Its page stays and says so.",
    responsibilities: ["Fixture: lead a fixture project."],
    requirements: ["Fixture: five years of project management."],
  },
  {
    slug: "fixture-quantity-surveyor",
    title: "Fixture: quantity surveyor",
    publication: "published",
    status: "open",
    closesAt: "2025-06-30T23:59:00+04:00",
    location: "Fixture City",
    summary: "Fixture copy: a role whose closing date has passed.",
    responsibilities: ["Fixture: value the works."],
    requirements: ["Fixture: a quantity surveying qualification."],
  },
  {
    slug: "fixture-draft-role",
    title: "Fixture: draft role",
    publication: "draft",
    status: "open",
    summary: "Fixture copy: a draft. It must never appear.",
    responsibilities: ["Fixture."],
    requirements: ["Fixture."],
  },
];

const closedNow = new Set((process.env.TGS_TEST_CLOSED_OPENINGS ?? "").split(",").filter(Boolean));

export const openingsData: readonly Opening[] =
  process.env.TGS_TEST_ZERO_OPENINGS === "1"
    ? []
    : openings.map((opening) => (closedNow.has(opening.slug) ? { ...opening, status: "closed" as const } : opening));
