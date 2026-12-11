import type { RecognitionContent } from "./types";

/**
 * Awards, certifications and press coverage for /recognition (A8).
 *
 * null until TGS supplies verified entries. While it is null, or while no
 * entry is published, /recognition returns 404 and has no menu link.
 *
 * Each entry needs evidence: the awarding body's or publication's own page,
 * or the certificate. Put certificate images in
 * src/features/recognition/images/ and import them, so size and blur
 * placeholder come from the file. `project` takes a slug from
 * src/features/projects/data.ts.
 *
 * The test build (npm run build:test) replaces this file with
 * test/fixtures/recognition.ts.
 */
export const recognitionContent: RecognitionContent | null = null;
