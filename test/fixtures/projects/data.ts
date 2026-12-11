/**
 * TEST FIXTURES: synthetic project records for the test build only.
 *
 * Aliased over src/features/projects/data.ts when TGS_TEST_BUILD=1 (see
 * next.config.ts). These are not TGS projects. Titles carry a "Fixture"
 * prefix, and the site shows a test-build banner, so screenshots cannot be
 * mistaken for real work. Photographs are licensed reference images; see
 * ./images/CREDITS.md.
 *
 * Coverage: 7 completed records (2 pages at 6 per page), 3 ongoing and
 * 0 upcoming (exercises an empty filter). Publication covers published,
 * listed (no case study) and draft (404).
 */
import type { Project, ProjectCollection, ProjectImage } from "@/features/projects/types";
import concreteFins from "./images/concrete-fins.jpg";
import concreteStair from "./images/concrete-stair.jpg";
import concreteWall from "./images/concrete-wall.jpg";
import rebar from "./images/rebar.jpg";
import rebarDetail from "./images/rebar-detail.jpg";
import steelFrame from "./images/steel-frame.jpg";
import steelFrameDetail from "./images/steel-frame-detail.jpg";
import steelTower from "./images/steel-tower.jpg";
import timberBeam from "./images/timber-beam.jpg";
import timberCeiling from "./images/timber-ceiling.jpg";

const img = {
  steelFrame: {
    src: steelFrame,
    alt: "Aerial view of a long, low steel portal frame on a levelled sand site.",
    focus: "55% 55%",
  },
  steelFrameDetail: {
    src: steelFrameDetail,
    alt: "Close aerial view of steel rafters and purlins meeting at a ridge.",
  },
  steelTower: {
    src: steelTower,
    alt: "Looking up at a multi-storey steel frame with a tower crane against blue sky.",
    focus: "40% 60%",
  },
  rebar: {
    src: rebar,
    alt: "Reinforcement cage tied inside timber formwork, with stacked form panels behind.",
    focus: "50% 70%",
  },
  rebarDetail: {
    src: rebarDetail,
    alt: "Close view of tied reinforcing bars inside a timber form edge.",
  },
  timberCeiling: {
    src: timberCeiling,
    alt: "Cedar tongue-and-groove ceiling crossed by dark timber beams.",
    focus: "50% 40%",
  },
  timberBeam: {
    src: timberBeam,
    alt: "A dark timber beam meeting a boarded cedar ceiling.",
  },
  concreteWall: {
    src: concreteWall,
    alt: "Smooth concrete wall with a regular grid of tie holes.",
  },
  concreteFins: {
    src: concreteFins,
    alt: "Two slender concrete fins in front of a tall concrete wall.",
    focus: "50% 30%",
  },
  concreteStair: {
    src: concreteStair,
    alt: "Underside of a cast concrete stair flight, lit from openings above.",
  },
} satisfies Record<string, ProjectImage>;

const FIXTURE_FACTS = [
  { label: "Record", value: "Test fixture — not a TGS project" },
  { label: "Location", value: "Fixture location" },
  { label: "Sector", value: "Fixture sector" },
] as const;

const FIXTURE_BODY = [
  "This is a synthetic record used to test the case-study layout. It is not a TGS project, and none of its details describe real work.",
  "The paragraph is long enough to show how body copy wraps beside the project facts on wide screens and how it follows them on a phone. Replace fixtures with approved records in src/features/projects/data.ts.",
];

const FIXTURE_SCOPE = ["Fixture scope item one", "Fixture scope item two", "Fixture scope item three"];

function fixture(
  record: Pick<Project, "slug" | "title" | "status" | "publication" | "cover" | "gallery"> &
    Partial<Pick<Project, "year" | "featured" | "summary">>,
): Project {
  return {
    summary: "A synthetic case study that exercises the layout with real-sized photographs and copy.",
    body: FIXTURE_BODY,
    scope: FIXTURE_SCOPE,
    facts: FIXTURE_FACTS,
    ...record,
  };
}

const projects: Project[] = [
  fixture({
    slug: "fixture-frame-hall",
    title: "Fixture A — Frame Hall",
    status: "completed",
    year: 2024,
    publication: "published",
    featured: true,
    // Exercises a photographic social preview; every other case study gets the branded card.
    cover: { ...img.steelFrame, clearedForSharing: true },
    gallery: [
      { ...img.steelFrameDetail, caption: "Fixture caption: ridge connection." },
      img.steelTower,
      img.concreteWall,
      { ...img.rebarDetail, caption: "Fixture caption: reinforcement detail." },
      img.timberBeam,
      img.concreteFins,
      img.concreteStair,
    ],
  }),
  fixture({
    slug: "fixture-timber-pavilion",
    title: "Fixture B — Timber Pavilion",
    status: "completed",
    year: 2023,
    publication: "published",
    featured: true,
    cover: img.timberCeiling,
    gallery: [img.timberBeam, img.concreteFins, img.concreteWall],
  }),
  fixture({
    slug: "fixture-stair-core",
    title: "Fixture C — Stair Core",
    status: "completed",
    year: 2022,
    publication: "published",
    featured: true,
    cover: img.concreteStair,
    gallery: [img.concreteFins, img.concreteWall],
  }),
  fixture({
    slug: "fixture-fin-wall",
    title: "Fixture D — Fin Wall",
    status: "completed",
    year: 2021,
    publication: "published",
    cover: img.concreteFins,
    gallery: [img.concreteWall, img.concreteStair],
  }),
  fixture({
    slug: "fixture-tie-wall",
    title: "Fixture E — Tie Wall",
    status: "completed",
    year: 2020,
    publication: "published",
    cover: img.concreteWall,
    gallery: [img.concreteFins],
  }),
  fixture({
    slug: "fixture-rebar-deck",
    title: "Fixture F — Rebar Deck",
    status: "completed",
    year: 2019,
    publication: "listed",
    cover: img.rebarDetail,
    gallery: [],
  }),
  fixture({
    slug: "fixture-tower-frame",
    title: "Fixture G — Tower Frame",
    status: "completed",
    year: 2019,
    publication: "published",
    cover: img.steelTower,
    gallery: [img.steelFrameDetail, img.steelFrame],
  }),
  fixture({
    slug: "fixture-slab-pour",
    title: "Fixture H — Slab Pour",
    status: "ongoing",
    publication: "published",
    featured: true,
    cover: img.rebar,
    gallery: [img.rebarDetail, img.concreteWall],
  }),
  fixture({
    slug: "fixture-beam-line",
    title: "Fixture I — Beam Line",
    status: "ongoing",
    publication: "listed",
    featured: true,
    cover: img.timberBeam,
    gallery: [],
  }),
  fixture({
    slug: "fixture-steel-bay",
    title: "Fixture J — Steel Bay",
    status: "ongoing",
    publication: "published",
    featured: true,
    cover: img.steelFrameDetail,
    gallery: [img.steelFrame, img.steelTower],
  }),
  fixture({
    slug: "fixture-draft-record",
    title: "Fixture K — Draft Record",
    status: "completed",
    year: 2018,
    publication: "draft",
    cover: img.concreteWall,
    gallery: [],
  }),
];

export const collection: ProjectCollection = { source: "fixtures", projects };
