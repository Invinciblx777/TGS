/**
 * TEST FIXTURES: a synthetic company story for the test build only.
 *
 * Aliased over src/features/about/data.ts when TGS_TEST_BUILD=1. Nothing
 * here is a TGS claim: years, milestones and the community initiative are
 * placeholders, every text says "Fixture", and the site shows a test-build
 * banner.
 */
import type { AboutContent } from "@/features/about/types";
import concreteWall from "./projects/images/concrete-wall.jpg";
import rebar from "./projects/images/rebar.jpg";
import steelFrame from "./projects/images/steel-frame.jpg";
import steelTower from "./projects/images/steel-tower.jpg";
import timberCeiling from "./projects/images/timber-ceiling.jpg";

export const aboutContent: AboutContent = {
  source: "fixtures",
  title: "Fixture: a company story for layout testing",
  overview: [
    "Fixture copy: this overview stands in for the approved TGS company overview. It shows the reading width and spacing of the opening.",
    "Fixture copy: a second paragraph, so the contents list sits below a realistic amount of text.",
  ],
  image: { src: steelFrame, alt: "Aerial view of a long, low steel portal frame on a levelled sand site.", focus: "55% 55%" },
  servicesIntro: "Fixture copy: the disciplines below come from the services collection.",
  mission: {
    mission: "Fixture mission: a one-sentence statement of purpose goes here once TGS approves it.",
    vision: "Fixture vision: a one-sentence statement of where TGS is heading goes here.",
  },
  philosophy: {
    title: "Fixture: philosophy in one line.",
    body: ["Fixture copy: this paragraph stands in for the approved philosophy, which the homepage introduces."],
    images: [
      { src: steelTower, alt: "Looking up at a multi-storey steel frame with a tower crane against blue sky.", focus: "40% 60%" },
      { src: rebar, alt: "Reinforcement cage tied inside timber formwork.", focus: "50% 70%" },
      { src: concreteWall, alt: "Smooth concrete wall with a regular grid of tie holes." },
    ],
  },
  values: {
    title: "Fixture: what we hold to",
    intro: "Fixture copy: five placeholder values, as on the reference.",
    items: [
      { name: "Fixture value one", description: "Fixture copy: one or two sentences explaining the value." },
      { name: "Fixture value two", description: "Fixture copy: one or two sentences explaining the value." },
      { name: "Fixture value three", description: "Fixture copy: one or two sentences explaining the value." },
      { name: "Fixture value four", description: "Fixture copy: one or two sentences explaining the value." },
      { name: "Fixture value five", description: "Fixture copy: one or two sentences explaining the value." },
    ],
  },
  community: {
    title: "Fixture: in the community",
    intro: "Fixture copy: shown only when TGS has an approved programme.",
    initiatives: [
      {
        title: "Fixture initiative",
        partner: "Fixture Partner Organisation",
        description: "Fixture copy: what the programme does and how TGS takes part.",
        image: { src: timberCeiling, alt: "Cedar tongue-and-groove ceiling crossed by dark timber beams." },
        link: { href: "https://partner.example/fixture-programme", label: "About the fixture programme" },
      },
    ],
  },
  history: {
    title: "Fixture: milestones",
    intro: "Fixture copy: placeholder years, oldest first. Real milestones need verified dates.",
    milestones: [
      { year: "1999", title: "Fixture milestone A", description: "Fixture copy: a short description of the milestone." },
      { year: "2004", title: "Fixture milestone B", description: "Fixture copy: a longer description, to show how a milestone wraps on a phone while its year stays beside it." },
      { year: "2011", title: "Fixture milestone C" },
      { year: "2017", title: "Fixture milestone D", description: "Fixture copy: a short description of the milestone." },
      { year: "2023", title: "Fixture milestone E", description: "Fixture copy: a short description of the milestone." },
    ],
  },
};
