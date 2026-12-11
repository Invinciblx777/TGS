import type { ServiceCollection } from "./types";

/**
 * Services offered by TGS Construction: the one source for /services, each
 * /services/<slug> page, its metadata, the menu, the homepage services
 * list and the list on /about.
 *
 * Empty until TGS confirms its disciplines and approves the copy. While it
 * is empty, /services returns 404 and no services link or teaser appears.
 *
 * To publish a discipline, add one record with `publication: "published"`.
 * Put photographs in src/features/services/images/ and import them, so
 * size and blur placeholder come from the file. `relatedProjects` takes
 * slugs from src/features/projects/data.ts.
 *
 * The test build (npm run build:test) replaces this file with
 * test/fixtures/services.ts.
 */
export const serviceCollection: ServiceCollection = {
  source: "production",
  services: [],
  workingPractices: [],
};
