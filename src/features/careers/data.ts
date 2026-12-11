import type { CareersContent, Opening } from "./types";

/**
 * Careers content (C1–C6) and openings (C7).
 *
 * `careersContent` is null until TGS approves employer copy. While it is
 * null, every /careers route returns 404 and there is no menu link, even
 * if openings are listed below.
 *
 * Openings: add one record per approved role with `publication:
 * "published"`. A role is open until `status` is "closed" or its
 * `closesAt` time passes. Closed roles leave the list, but their page
 * stays and says applications have closed. Never reuse a slug.
 *
 * Online applications (C8) also need server configuration: see
 * docs/applications.md. Without it, openings show how to apply instead
 * of a form.
 *
 * The test build (npm run build:test) replaces this file with
 * test/fixtures/careers/data.ts.
 */
export const careersContent: CareersContent | null = null;

export const openingsData: readonly Opening[] = [];
