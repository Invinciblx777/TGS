import { testAdapter } from "@/features/contact/test-adapter";
import type { DeliveryResult, Enquiry, EnquiryAdapter } from "./types";

/**
 * Enquiry delivery happens on the server only.
 *
 * Production: set ENQUIRY_WEBHOOK_URL (HTTPS) to an endpoint TGS has
 * approved, for example a form-to-email service, CRM or automation hook.
 * ENQUIRY_WEBHOOK_TOKEN is optional and is sent as a Bearer token. The
 * endpoint must answer 2xx only once it has accepted the enquiry. See
 * docs/enquiry-delivery.md.
 *
 * Without configuration there is no adapter. The contact page then says
 * that online enquiries are unavailable and does not show the form.
 */
const TIMEOUT_MS = 10_000;

function webhookAdapter(): EnquiryAdapter | null {
  const raw = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    console.error("[enquiry] ENQUIRY_WEBHOOK_URL is not a valid URL; online enquiries are disabled.");
    return null;
  }
  if (url.protocol !== "https:") {
    console.error("[enquiry] ENQUIRY_WEBHOOK_URL must use https; online enquiries are disabled.");
    return null;
  }
  const token = process.env.ENQUIRY_WEBHOOK_TOKEN?.trim();

  return {
    name: "webhook",
    async deliver(enquiry) {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Idempotency-Key": enquiry.submissionId,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ type: "website-enquiry", ...enquiry }),
          signal: AbortSignal.timeout(TIMEOUT_MS),
          cache: "no-store",
        });
        if (!response.ok) {
          console.error(`[enquiry] webhook answered ${response.status} for ${enquiry.submissionId}`);
          return { ok: false };
        }
        const body = (await response.json().catch(() => null)) as { reference?: unknown } | null;
        const reference =
          typeof body?.reference === "string" && body.reference ? body.reference : enquiry.submissionId.slice(0, 8).toUpperCase();
        return { ok: true, reference };
      } catch (error) {
        console.error(`[enquiry] webhook failed for ${enquiry.submissionId}:`, (error as Error).name);
        return { ok: false };
      }
    },
  };
}

export function getEnquiryAdapter(): EnquiryAdapter | null {
  return testAdapter ?? webhookAdapter();
}

/**
 * Duplicate protection on the server: a repeated submission ID (double
 * click, resubmitted form) shares the in-flight delivery or reuses its
 * confirmed result instead of delivering twice. Failures are not kept, so
 * a retry can go through.
 */
const deliveries = new Map<string, { at: number; result: Promise<DeliveryResult> }>();
const KEEP_MS = 30 * 60_000;

export function deliverOnce(adapter: EnquiryAdapter, enquiry: Enquiry): Promise<DeliveryResult> {
  const now = Date.now();
  for (const [key, entry] of deliveries) if (now - entry.at > KEEP_MS) deliveries.delete(key);

  const existing = deliveries.get(enquiry.submissionId);
  if (existing) return existing.result;

  const result = adapter.deliver(enquiry).then((outcome) => {
    if (!outcome.ok) deliveries.delete(enquiry.submissionId);
    return outcome;
  });
  deliveries.set(enquiry.submissionId, { at: now, result });
  return result;
}
