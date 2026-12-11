import type { ApplicationIntake } from "./intake-types";

/**
 * Production builds have no test intake. In the test build, the fixture
 * receives the production builder so a test run can exercise the real
 * configuration checks (TGS_TEST_INTAKE=production). The test build
 * aliases this module to test/fixtures/careers/test-intake.ts (see
 * next.config.ts).
 */
export type TestIntake = (production: () => ApplicationIntake | null) => ApplicationIntake | null;

export const testIntake: TestIntake | null = null;
