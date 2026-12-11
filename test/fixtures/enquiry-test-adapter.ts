/**
 * TEST FIXTURE: local enquiry adapter for the test build only.
 *
 * Nothing leaves the machine. Use synthetic data:
 * - an address at the reserved domain fail.test (e.g. someone@fail.test)
 *   simulates a delivery failure
 * - any other address is accepted after a short delay, so the pending
 *   state is visible
 *
 * Accepted enquiries are logged to the server console without their message.
 */
import type { EnquiryAdapter } from "@/features/contact/types";

const DELAY_MS = 900;

export const testAdapter: EnquiryAdapter = {
  name: "test",
  async deliver(enquiry) {
    await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
    if (enquiry.email.toLowerCase().endsWith("@fail.test")) {
      console.info(`[enquiry:test] simulated failure for ${enquiry.submissionId}`);
      return { ok: false };
    }
    const reference = `TEST-${enquiry.submissionId.slice(0, 8).toUpperCase()}`;
    console.info(`[enquiry:test] accepted ${reference}`);
    return { ok: true, reference };
  },
};
