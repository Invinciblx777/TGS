import type { AboutContent } from "./types";

/**
 * Approved company story for /about. `null` until TGS approves an overview:
 * /about then returns 404 and no About link or homepage story link appears.
 *
 * Only add verified dates, names and claims. See ./types.ts for the shape;
 * sections left out disappear cleanly.
 *
 * The test build (npm run build:test) replaces this file with
 * test/fixtures/about.ts.
 */
export const aboutContent: AboutContent | null = null;
