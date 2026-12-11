/**
 * TEST FIXTURES: synthetic recognition entries for the test build only.
 *
 * Aliased over src/features/recognition/data.ts when TGS_TEST_BUILD=1. No
 * award, body or publication here is real: names say "Fixture", the
 * certificate images say "FIXTURE · NOT A REAL AWARD", press links use the
 * reserved .example domain, and the site shows a test-build banner.
 *
 * Coverage: an award with a two-image gallery and a related published
 * project; a press-only entry; a text-only certification; an award naming a
 * listed-only project (no project link shows); a draft (never shown).
 */
import type { RecognitionContent } from "@/features/recognition/types";
import certificateLandscape from "./images/certificate-landscape.jpg";
import certificatePortrait from "./images/certificate-portrait.jpg";

export const recognitionContent: RecognitionContent = {
  source: "fixtures",
  title: "Fixture: recognition",
  intro: "Fixture copy: awards, certifications and coverage, each verified against its source before publication.",
  entries: [
    {
      id: "fixture-award-frame-hall",
      publication: "published",
      kind: "award",
      year: 2025,
      title: "Fixture Award for Structural Steel",
      source: "Fixture Awards Body",
      category: "Winner, fixture category",
      description: "Fixture copy: one sentence on what the award recognised.",
      project: "fixture-frame-hall",
      gallery: [
        { src: certificatePortrait, alt: "Synthetic certificate marked “Fixture, not a real award”, portrait format.", caption: "Fixture certificate (synthetic)" },
        { src: certificateLandscape, alt: "Synthetic commendation certificate marked “Fixture, not a real award”, landscape format.", caption: "Fixture commendation (synthetic)" },
      ],
    },
    {
      id: "fixture-press-feature",
      publication: "published",
      kind: "press",
      year: 2025,
      title: "Fixture headline: a feature on drawing-led delivery",
      source: "Fixture Construction Weekly",
      link: { href: "https://press.example/fixture-feature", label: "Read in Fixture Construction Weekly" },
    },
    {
      id: "fixture-certification",
      publication: "published",
      kind: "certification",
      year: 2024,
      title: "Fixture certification",
      source: "Fixture Certification Body",
      description: "Fixture copy: a text-only entry, with no gallery, link or project.",
    },
    {
      id: "fixture-commendation-listed",
      publication: "published",
      kind: "commendation",
      year: 2023,
      title: "Fixture commendation for reinforced concrete",
      source: "Fixture Industry Association",
      project: "fixture-rebar-deck",
      description: "Fixture copy: names a listed-only project, so no project link appears.",
    },
    {
      id: "fixture-draft-entry",
      publication: "draft",
      kind: "award",
      year: 2026,
      title: "Fixture draft award",
      source: "Fixture body",
    },
  ],
};
