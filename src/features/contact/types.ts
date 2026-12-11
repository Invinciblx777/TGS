import type { EnquiryErrors, EnquiryValues } from "./validation";

export type Enquiry = EnquiryValues & {
  /** Client-generated key; repeated submissions with it are delivered once. */
  submissionId: string;
  submittedAt: string;
  pageUrl: string;
};

export type DeliveryResult = { ok: true; reference: string } | { ok: false };

/** A delivery service (webhook, test adapter). Must confirm acceptance. */
export type EnquiryAdapter = {
  name: string;
  deliver(enquiry: Enquiry): Promise<DeliveryResult>;
};

export type EnquiryState =
  | { status: "idle"; values: EnquiryValues; errors: EnquiryErrors }
  | { status: "invalid"; values: EnquiryValues; errors: EnquiryErrors }
  | { status: "failed"; values: EnquiryValues; errors: EnquiryErrors }
  | { status: "unavailable"; values: EnquiryValues; errors: EnquiryErrors }
  | { status: "sent"; values: EnquiryValues; errors: EnquiryErrors; reference: string };
