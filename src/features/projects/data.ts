import type { ProjectCollection } from "./types";

/**
 * The approved TGS project collection: the only place project content lives.
 *
 * Adding one record here populates the projects index and its filters, the
 * homepage featured work, the case-study page (when `publication` is
 * "published") and the previous/next links. See docs/feature-map.md for
 * the fields TGS must verify before a record is added.
 *
 * Photographs go in src/features/projects/images/ and are imported here:
 *
 *   import cover from "./images/example-cover.jpg";
 *
 * In the test build this module is replaced by test/fixtures/projects/data.ts.
 */
export const collection: ProjectCollection = {
  source: "production",
  projects: [],
};
