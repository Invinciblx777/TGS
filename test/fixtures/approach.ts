/**
 * TEST FIXTURES: a synthetic approach guide for the test build only.
 *
 * Aliased over src/features/approach/data.ts when TGS_TEST_BUILD=1.
 * Coverage: the seven core topics; "integration" is conditional and
 * marked confirmed (shown); "ideas" is conditional and unconfirmed
 * (omitted from the page, contents and menu). No statistics are claimed.
 */
import type { ApproachContent } from "@/features/approach/types";
import concreteStair from "./projects/images/concrete-stair.jpg";
import steelFrameDetail from "./projects/images/steel-frame-detail.jpg";
import timberCeiling from "./projects/images/timber-ceiling.jpg";

const detail = (title: string) => ({
  title,
  summary: "Fixture copy: one line shown while closed.",
  body: [
    "Fixture copy: supporting detail behind a native disclosure.",
    "Fixture copy: a second paragraph inside the open disclosure.",
  ],
});

export const approachContent: ApproachContent = {
  source: "fixtures",
  title: "Fixture: how the work is delivered",
  intro: ["Fixture copy: this introduction stands in for the approved approach overview. The topics below are placeholders."],
  topics: [
    // Deliberately out of order: the page sorts topics into the fixed order.
    {
      id: "technology",
      title: "Technology",
      label: "Technology",
      publication: "published",
      statement: "Fixture copy: tools are named here only once TGS confirms it uses them.",
      body: ["Fixture copy: a paragraph about how drawings, models and records are shared."],
      details: [detail("Drawings and models"), detail("Site records")],
      image: { src: steelFrameDetail, alt: "Close aerial view of steel rafters and purlins meeting at a ridge." },
    },
    {
      id: "quality",
      title: "Quality",
      label: "Quality",
      publication: "published",
      statement: "Fixture copy: each stage is checked against the drawings before the next begins.",
      body: ["Fixture copy: a paragraph about inspection and test plans."],
      details: [detail("Inspection and test plans"), detail("Handover records")],
    },
    {
      id: "craftsmanship",
      title: "Craftsmanship",
      label: "Craftsmanship",
      publication: "published",
      statement: "Fixture copy: the detail that is seen last is planned first.",
      body: ["Fixture copy: a paragraph about trades and finishes."],
      image: { src: timberCeiling, alt: "Cedar tongue-and-groove ceiling crossed by dark timber beams.", focus: "50% 40%" },
    },
    {
      id: "safety",
      title: "Health, safety, security and environment",
      label: "Safety",
      publication: "published",
      statement: "Fixture copy: commitments only; figures appear once verified records exist.",
      body: ["Fixture copy: a paragraph about site safety, security and environmental care."],
      details: [detail("Health and safety"), detail("Site security"), detail("Environment")],
    },
    {
      id: "delivery",
      title: "Delivery",
      label: "Delivery",
      publication: "published",
      statement: "Fixture copy: the programme is shared, so everyone knows where the project stands.",
      body: ["Fixture copy: a paragraph about planning and reporting."],
    },
    {
      id: "innovation",
      title: "Innovation",
      label: "Innovation",
      publication: "published",
      statement: "Fixture copy: improvements are tried on small elements before they reach a whole project.",
      body: ["Fixture copy: a paragraph about trialling better methods."],
    },
    {
      id: "sustainability",
      title: "Sustainability",
      label: "Sustainability",
      publication: "published",
      statement: "Fixture copy: practices are listed only once they are verified.",
      body: ["Fixture copy: a paragraph about waste, materials and energy on site."],
      details: [detail("Materials"), detail("Waste")],
      image: { src: concreteStair, alt: "Underside of a cast concrete stair flight, lit from openings above." },
    },
    {
      id: "integration",
      title: "In-house integration",
      label: "Integration",
      publication: "published",
      confirmedByTGS: true,
      statement: "Fixture copy: a conditional topic, shown because this fixture marks it confirmed.",
      body: ["Fixture copy: a paragraph about work kept in house."],
    },
    {
      id: "ideas",
      title: "Fixture ideas programme",
      label: "Ideas",
      publication: "published",
      statement: "Fixture copy: a conditional topic without confirmation. It must not appear.",
      body: ["Fixture copy: must not render."],
    },
  ],
};
