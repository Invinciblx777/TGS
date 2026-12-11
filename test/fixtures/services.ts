/**
 * TEST FIXTURES: synthetic service records for the test build only.
 *
 * Aliased over src/features/services/data.ts when TGS_TEST_BUILD=1 (see
 * next.config.ts). The five reference disciplines exercise the templates.
 * They are not confirmed TGS services: every summary and statement starts
 * with "Fixture copy", and the site shows a test-build banner.
 *
 * Coverage: civil and facades link related projects (published case
 * studies); infrastructure names a listed-only project, so no related work
 * shows; MEP has sub-areas; modular has no photographs; "interiors" is a
 * draft and must 404.
 */
import type { ServiceCollection } from "@/features/services/types";
import concreteFins from "./projects/images/concrete-fins.jpg";
import concreteStair from "./projects/images/concrete-stair.jpg";
import rebar from "./projects/images/rebar.jpg";
import rebarDetail from "./projects/images/rebar-detail.jpg";
import steelFrameDetail from "./projects/images/steel-frame-detail.jpg";
import steelTower from "./projects/images/steel-tower.jpg";
import timberBeam from "./projects/images/timber-beam.jpg";

export const serviceCollection: ServiceCollection = {
  source: "fixtures",
  intro: "Fixture copy: five reference disciplines that exercise the services index and page template.",
  services: [
    {
      slug: "civil",
      title: "Civil",
      publication: "published",
      summary: "Fixture copy: groundworks, foundations and structural concrete, set out from the drawings.",
      statement: "Fixture copy: the structure starts below ground, so the setting out is checked before anything is poured.",
      areas: [
        { title: "Earthworks", description: "Fixture copy: excavation, levels and compaction.", items: ["Site clearance", "Cut and fill", "Compaction testing"] },
        { title: "Foundations", description: "Fixture copy: pads, strips and piled foundations." },
        { title: "Structural concrete", description: "Fixture copy: formwork, reinforcement and pours.", items: ["Formwork", "Reinforcement", "Pour sequencing"] },
      ],
      contribution: [
        "Fixture copy: this paragraph stands in for how TGS would describe its own role on civil works.",
        "Fixture copy: a second paragraph shows the reading width of the contribution column.",
      ],
      image: { src: rebar, alt: "Reinforcement cage tied inside timber formwork, with stacked form panels behind.", focus: "50% 70%" },
      detailImage: { src: rebarDetail, alt: "Close view of tied reinforcing bars inside a timber form edge." },
      relatedProjects: ["fixture-frame-hall", "fixture-slab-pour"],
      enquiryPrompt: "Planning civil works?",
    },
    {
      slug: "mep",
      title: "Mechanical, electrical and plumbing",
      navLabel: "MEP",
      publication: "published",
      summary: "Fixture copy: building services coordinated with the structure from the first drawings.",
      statement: "Fixture copy: services are planned with the structure, not fitted around it afterwards.",
      areas: [
        { title: "Mechanical", description: "Fixture copy: heating, ventilation and air conditioning.", items: ["Ventilation", "Heating and cooling"] },
        { title: "Electrical", description: "Fixture copy: power, lighting and low-voltage systems.", items: ["Distribution", "Lighting", "Data and security"] },
        { title: "Plumbing", description: "Fixture copy: water supply, drainage and sanitary systems.", items: ["Water supply", "Drainage"] },
      ],
      contribution: ["Fixture copy: this paragraph stands in for how TGS would coordinate building services."],
      image: { src: steelFrameDetail, alt: "Close aerial view of steel rafters and purlins meeting at a ridge." },
    },
    {
      slug: "infrastructure",
      title: "Infrastructure and landscaping",
      navLabel: "Infrastructure",
      publication: "published",
      summary: "Fixture copy: roads, utilities and hard and soft landscaping around the building.",
      statement: "Fixture copy: the ground around a building is built with the same care as the building.",
      areas: [
        { title: "Roads and paving" },
        { title: "Utilities", description: "Fixture copy: connections and external services." },
        { title: "Landscaping", description: "Fixture copy: hard and soft landscaping." },
      ],
      contribution: ["Fixture copy: this page names a listed-only project as related work, so no related project is shown."],
      image: { src: concreteStair, alt: "Underside of a cast concrete stair flight, lit from openings above." },
      relatedProjects: ["fixture-rebar-deck"],
    },
    {
      slug: "facades",
      title: "Facades",
      publication: "published",
      summary: "Fixture copy: building envelopes installed to tolerance and sealed against the weather.",
      statement: "Fixture copy: the facade is where tolerances become visible, so every line is checked.",
      areas: [
        { title: "Cladding systems", description: "Fixture copy: rainscreen and panel systems." },
        { title: "Glazing", description: "Fixture copy: windows, curtain walling and doors." },
        { title: "Weatherproofing", description: "Fixture copy: membranes, seals and testing." },
      ],
      contribution: ["Fixture copy: this paragraph stands in for how TGS would describe facade delivery."],
      image: { src: concreteFins, alt: "Two slender concrete fins in front of a tall concrete wall." },
      detailImage: { src: timberBeam, alt: "A dark timber beam meeting a boarded cedar ceiling." },
      relatedProjects: ["fixture-fin-wall"],
    },
    {
      slug: "modular",
      title: "Modular construction",
      navLabel: "Modular",
      publication: "published",
      summary: "Fixture copy: building elements made off site and assembled in sequence.",
      statement: "Fixture copy: work made off site arrives ready to fit, so the site sequence stays short.",
      areas: [
        { title: "Off-site manufacture", description: "Fixture copy: volumetric and panelised elements." },
        { title: "Assembly", description: "Fixture copy: delivery, lifting and connection on site." },
      ],
      contribution: ["Fixture copy: this page has no photographs, to show the template without them."],
    },
    {
      slug: "interiors",
      title: "Fixture draft — Interiors",
      publication: "draft",
      summary: "Fixture copy: a draft service that must not appear anywhere.",
      statement: "Fixture copy: draft.",
      areas: [],
      contribution: [],
      image: { src: steelTower, alt: "Looking up at a multi-storey steel frame with a tower crane." },
    },
  ],
  workingPractices: [
    {
      title: "Technology on site",
      summary: "Fixture copy: how drawings and records are shared.",
      body: [
        "Fixture copy: this disclosure stands in for the tools TGS would confirm.",
        "Fixture copy: a second paragraph shows spacing inside an open disclosure.",
      ],
    },
    {
      title: "Shared skills",
      summary: "Fixture copy: how trades work together.",
      body: ["Fixture copy: this disclosure stands in for how teams share skills across disciplines."],
    },
    {
      title: "Training",
      body: ["Fixture copy: this disclosure has no summary line, to show the closed state without one."],
    },
  ],
};
