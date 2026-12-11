import type { ApproachContent } from "./types";

/**
 * How TGS delivers its work: /approach. `null` until TGS approves at least
 * one topic: /approach then returns 404 and no Approach link or homepage
 * teaser appears.
 *
 * Topics render in the fixed order of TOPIC_IDS (./types.ts) whatever
 * their order here. "integration" and "ideas" also need
 * `confirmedByTGS: true`. Statistics and certifications only from
 * verified records.
 *
 * The test build (npm run build:test) replaces this file with
 * test/fixtures/approach.ts.
 */
export const approachContent: ApproachContent | null = null;
