"use server";

import { headers } from "next/headers";
import { deliverOnce, getEnquiryAdapter } from "./delivery";
import type { EnquiryState } from "./types";
import { readValues, validate } from "./validation";

const SUBMISSION_ID = /^[A-Za-z0-9-]{8,64}$/;

/** Server-side enquiry submission. Shows success only after the adapter confirms. */
export async function submitEnquiry(_previous: EnquiryState, data: FormData): Promise<EnquiryState> {
  const values = readValues(data);
  const adapter = getEnquiryAdapter();
  if (!adapter) return { status: "unavailable", values, errors: {} };

  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  // Honeypot: a field people never see. Filled in means automated, so it is not delivered.
  const trap = data.get("website");
  const submissionId = String(data.get("submissionId") ?? "");
  if ((typeof trap === "string" && trap.length > 0) || !SUBMISSION_ID.test(submissionId)) {
    return { status: "failed", values, errors: {} };
  }

  const referer = (await headers()).get("referer") ?? "";
  const result = await deliverOnce(adapter, {
    ...values,
    submissionId,
    submittedAt: new Date().toISOString(),
    pageUrl: referer.slice(0, 300),
  });

  return result.ok
    ? { status: "sent", values, errors: {}, reference: result.reference }
    : { status: "failed", values, errors: {} };
}
