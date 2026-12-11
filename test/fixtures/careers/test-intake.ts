/**
 * TEST FIXTURE: local application intake for the test build only.
 *
 * Aliased over src/features/careers/test-intake.ts when TGS_TEST_BUILD=1.
 * Nothing leaves the machine:
 * - storage: the real filesystem storage, in a temporary folder outside the
 *   project (os.tmpdir()/tgs-test-applications), so private-file handling
 *   and retry reuse are exercised for real
 * - scanner: treats a file containing TGS-FIXTURE-MALWARE-MARKER as infected
 * - spam check: always passes (the honeypot still applies)
 * - HR delivery: logs an accepted application without personal details
 *     an email at fail.test      always fails
 *     an email at fail-once.test fails on the first attempt per
 *                                submission, then succeeds (retry test)
 *
 * TGS_TEST_INTAKE switches it when the server starts:
 * - "off": no intake, as when production is not configured
 * - "production": the real configuration checks, with no settings (off)
 */
import os from "node:os";
import path from "node:path";
import { filesystemStorage } from "@/features/careers/storage";
import type { ApplicationIntake } from "@/features/careers/intake-types";
import type { TestIntake } from "@/features/careers/test-intake";

const DELAY_MS = 900;
const MARKER = Buffer.from("TGS-FIXTURE-MALWARE-MARKER");
const attempts = new Map<string, number>();
const accepted = new Set<string>();

const fixtureIntake: ApplicationIntake = {
  storage: filesystemStorage(path.join(os.tmpdir(), "tgs-test-applications")),
  scanner: {
    name: "fixture-scanner",
    async scan(bytes) {
      return Buffer.from(bytes).includes(MARKER) ? "infected" : "clean";
    },
  },
  spam: {
    name: "fixture-spam-check",
    async verify() {
      return true;
    },
  },
  delivery: {
    name: "fixture-hr",
    async deliver(application) {
      await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
      const id = application.submissionId;
      const tries = (attempts.get(id) ?? 0) + 1;
      attempts.set(id, tries);
      const email = application.applicant.email.toLowerCase();
      if (email.endsWith("@fail.test") || (email.endsWith("@fail-once.test") && tries === 1)) {
        console.info(`[applications:test] simulated HR failure for ${id} (attempt ${tries})`);
        return { ok: false };
      }
      const duplicate = accepted.has(id);
      accepted.add(id);
      const reference = `TEST-${id.slice(0, 8).toUpperCase()}`;
      console.info(`[applications:test] HR accepted ${reference} role=${application.role.slug} attempt=${tries}${duplicate ? " DUPLICATE" : ""}`);
      return { ok: true, reference };
    },
  },
};

export const testIntake: TestIntake = (production) => {
  const mode = process.env.TGS_TEST_INTAKE;
  if (mode === "off") return null;
  if (mode === "production") return production();
  return fixtureIntake;
};
