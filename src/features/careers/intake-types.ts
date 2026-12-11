import type { ResumeExtension } from "./application-rules";

/**
 * The parts an online application passes through, on the server only.
 * Production builds them from environment variables (intake.ts); the test
 * build swaps in local fixtures (test-intake.ts).
 */

/** What private storage records about one submission's résumé. */
export type StoredResume = {
  submissionId: string;
  /** Original file name, kept for HR. Never logged. */
  fileName: string;
  extension: ResumeExtension;
  size: number;
  sha256: string;
  /** ISO time it was stored; retention runs from here. */
  storedAt: string;
  /** The spam check passed for this submission. */
  verified: boolean;
  /** Set once HR delivery is confirmed. */
  deliveredAt?: string;
  reference?: string;
};

/** Private, non-public storage for résumés. Writing the same submission twice must be safe. */
export type ResumeStorage = {
  name: string;
  find(submissionId: string): Promise<StoredResume | null>;
  put(resume: Omit<StoredResume, "storedAt" | "deliveredAt" | "reference">, bytes: Uint8Array): Promise<StoredResume>;
  read(submissionId: string): Promise<Uint8Array | null>;
  markDelivered(submissionId: string, reference: string): Promise<void>;
};

export type ScanResult = "clean" | "infected" | "error";

/** Malware scan run before a file is stored. */
export type ResumeScanner = {
  name: string;
  scan(bytes: Uint8Array): Promise<ScanResult>;
};

/** Spam protection beyond the honeypot. */
export type SpamCheck = {
  name: string;
  /** Public widget settings for the form, if the check needs one. */
  widget?: { siteKey: string };
  verify(input: { token: string; ip: string | null; submissionId: string }): Promise<boolean>;
};

/** What HR receives. The résumé travels with it; storage keeps the private copy. */
export type ApplicationForHR = {
  submissionId: string;
  submittedAt: string;
  role: { slug: string; title: string } | { slug: "general"; title: "General application" };
  applicant: { name: string; email: string; phone: string };
  resume: StoredResume & { contentType: string; storageKey: string };
};

export type HRDeliveryResult = { ok: true; reference: string } | { ok: false };

/** Delivery to TGS's HR destination. Must answer ok only once HR has accepted the application. */
export type ApplicationDelivery = {
  name: string;
  deliver(application: ApplicationForHR, bytes: Uint8Array): Promise<HRDeliveryResult>;
};

export type ApplicationIntake = {
  storage: ResumeStorage;
  scanner: ResumeScanner;
  spam: SpamCheck;
  delivery: ApplicationDelivery;
};
