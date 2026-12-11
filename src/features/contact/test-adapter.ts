import type { EnquiryAdapter } from "./types";

/**
 * Production builds have no test adapter. The test build aliases this module
 * to test/fixtures/enquiry-test-adapter.ts (see next.config.ts).
 */
export const testAdapter: EnquiryAdapter | null = null;
