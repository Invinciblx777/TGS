"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import {
  GENERAL_ROLE,
  RESUME_TYPES,
  readApplication,
  resumeError,
  resumeExtension,
  validateText,
  type ApplicationErrors,
} from "./application-rules";
import type { ApplicationState, RoleOption } from "./application-state";
import { careers, getPublishedOpening, isOpen, openOpenings } from "./content";
import { getApplicationIntake } from "./intake";
import type { ApplicationForHR, ApplicationIntake, StoredResume } from "./intake-types";
import { contentMatches } from "./scanner";

const SUBMISSION_ID = /^[A-Za-z0-9-]{8,64}$/;

/** Roles an applicant can choose right now. */
async function currentRoles(): Promise<RoleOption[]> {
  const roles: RoleOption[] = openOpenings().map((opening) => ({ value: opening.slug, label: opening.title }));
  if (careers?.applications.talentCommunity) roles.push({ value: GENERAL_ROLE, label: "General application" });
  return roles;
}

type Outcome = { kind: "sent"; reference: string } | { kind: "failed"; stored: StoredResume | null } | { kind: "rejected" };

/**
 * One run per submission id at a time; a confirmed result is reused, so a
 * double click or a resubmitted form never sends HR a second application.
 * Failures are dropped, so the applicant can retry.
 */
const runs = new Map<string, { at: number; outcome: Promise<Outcome> }>();
const KEEP_MS = 30 * 60_000;

function once(submissionId: string, run: () => Promise<Outcome>): Promise<Outcome> {
  const now = Date.now();
  for (const [key, entry] of runs) if (now - entry.at > KEEP_MS) runs.delete(key);
  const existing = runs.get(submissionId);
  if (existing) return existing.outcome;
  const outcome = run()
    .catch((error: unknown): Outcome => {
      console.error(`[applications] ${submissionId} failed:`, (error as Error).name);
      return { kind: "failed", stored: null };
    })
    .then((result) => {
      if (result.kind !== "sent") runs.delete(submissionId);
      return result;
    });
  runs.set(submissionId, { at: now, outcome });
  return outcome;
}

/**
 * Store (after scanning) and deliver. If storage succeeded on an earlier
 * attempt, the stored copy is reused and only delivery is retried, under
 * the same idempotency key.
 */
async function storeAndDeliver(
  intake: ApplicationIntake,
  application: Omit<ApplicationForHR, "resume">,
  upload: { bytes: Uint8Array; fileName: string; extension: "pdf" | "docx" } | null,
  previous: StoredResume | null,
): Promise<Outcome> {
  let stored = previous;
  let bytes = upload?.bytes ?? null;

  if (!stored) {
    if (!upload) return { kind: "failed", stored: null };
    const scan = await intake.scanner.scan(upload.bytes);
    if (scan === "infected") {
      console.warn(`[applications] ${application.submissionId}: résumé rejected by the scanner`);
      return { kind: "rejected" };
    }
    if (scan === "error") {
      console.error(`[applications] ${application.submissionId}: scanner unavailable`);
      return { kind: "failed", stored: null };
    }
    stored = await intake.storage.put(
      {
        submissionId: application.submissionId,
        fileName: upload.fileName,
        extension: upload.extension,
        size: upload.bytes.length,
        sha256: createHash("sha256").update(upload.bytes).digest("hex"),
        verified: true,
      },
      upload.bytes,
    );
    console.info(`[applications] ${application.submissionId}: résumé stored (${intake.storage.name})`);
  } else {
    bytes = await intake.storage.read(application.submissionId);
    if (!bytes) return { kind: "failed", stored };
  }

  const result = await intake.delivery.deliver(
    {
      ...application,
      resume: { ...stored, contentType: RESUME_TYPES[stored.extension].mime, storageKey: stored.submissionId },
    },
    bytes!,
  );
  if (!result.ok) {
    console.error(`[applications] ${application.submissionId}: HR delivery failed; résumé kept for retry`);
    return { kind: "failed", stored };
  }
  await intake.storage.markDelivered(application.submissionId, result.reference);
  console.info(`[applications] ${application.submissionId}: accepted by HR`);
  return { kind: "sent", reference: result.reference };
}

/**
 * Server-side application submission. Validates every field, re-checks
 * that the role is still open, checks the résumé's size, type and contents,
 * runs the spam check, then stores and delivers. Success is reported only
 * after HR delivery confirms. Personal details and files are never logged.
 */
export async function submitApplication(_previous: ApplicationState, data: FormData): Promise<ApplicationState> {
  const values = readApplication(data);
  const roles = await currentRoles();
  const intake = getApplicationIntake();
  if (!careers || !intake) return { status: "unavailable", values, errors: {}, roles };

  const submissionId = String(data.get("submissionId") ?? "");
  const trap = data.get("website");
  if ((typeof trap === "string" && trap.length > 0) || !SUBMISSION_ID.test(submissionId)) {
    return { status: "failed", values, errors: {}, roles, failure: "verification" };
  }

  const previous = await intake.storage.find(submissionId).catch(() => null);
  if (previous?.reference) {
    return { status: "sent", values, errors: {}, reference: previous.reference, roleTitle: roleTitleOf(values.role) };
  }

  const errors: ApplicationErrors = validateText(values);

  // The role is re-checked now: the page may have been open since before it closed.
  let roleClosed: string | undefined;
  let role: ApplicationForHR["role"] | undefined;
  if (values.role === GENERAL_ROLE) {
    if (careers.applications.talentCommunity) role = { slug: GENERAL_ROLE, title: "General application" };
    else errors.role = "General applications are closed. Choose one of the current openings.";
  } else if (values.role) {
    const opening = getPublishedOpening(values.role);
    if (opening && isOpen(opening)) role = { slug: opening.slug, title: opening.title };
    else {
      roleClosed = opening?.title;
      errors.role = opening
        ? `Applications for ${opening.title} have now closed, so this application has not been sent. ${
            roles.length > 0 ? "Choose another role or come back to our openings later." : "There are no other openings right now."
          }`
        : "That role is not open for applications. Choose a role from the list.";
    }
  }

  const file = data.get("resume");
  const chosen = file instanceof File && (file.size > 0 || file.name !== "") ? file : null;
  let upload: { bytes: Uint8Array; fileName: string; extension: "pdf" | "docx" } | null = null;
  if (chosen || !previous) {
    const problem = resumeError(chosen ? { name: chosen.name, size: chosen.size } : null);
    if (problem) errors.resume = problem;
    else if (chosen) {
      const extension = resumeExtension(chosen.name)!;
      const bytes = new Uint8Array(await chosen.arrayBuffer());
      if (!contentMatches(bytes, extension)) {
        errors.resume = `The selected file is not a readable ${RESUME_TYPES[extension].label} document. Save it again and choose the new file.`;
      } else {
        upload = { bytes, fileName: chosen.name.slice(0, 200), extension };
      }
    }
  }

  // Without JavaScript the browser empties the file field whenever the page comes back.
  const enhanced = data.get("enhanced") === "1";
  const kept = { roles, storedResume: previous?.fileName };

  if (Object.keys(errors).length > 0 || !role) {
    return {
      status: "invalid",
      values,
      errors,
      ...kept,
      roleClosed,
      fileCleared: !enhanced && Boolean(upload) && !previous,
    };
  }

  const requestHeaders = await headers();
  if (!previous?.verified) {
    const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    const token = String(data.get("cf-turnstile-response") ?? "");
    if (!(await intake.spam.verify({ token, ip, submissionId }))) {
      return { status: "failed", values, errors: {}, ...kept, failure: "verification", fileCleared: !enhanced && Boolean(upload) };
    }
  }

  const outcome = await once(submissionId, () =>
    storeAndDeliver(
      intake,
      {
        submissionId,
        submittedAt: new Date().toISOString(),
        role: role!,
        applicant: { name: values.name, email: values.email, phone: values.phone },
      },
      upload,
      previous,
    ),
  );

  if (outcome.kind === "sent") {
    return { status: "sent", values, errors: {}, reference: outcome.reference, roleTitle: role.title };
  }
  if (outcome.kind === "rejected") {
    return {
      status: "invalid",
      values,
      errors: { resume: "This file could not be accepted. Save your résumé again as a new PDF and choose that file." },
      ...kept,
    };
  }
  const storedNow = outcome.stored ?? previous;
  return {
    status: "failed",
    values,
    errors: {},
    roles,
    failure: "delivery",
    storedResume: storedNow?.fileName,
    fileCleared: !enhanced && !storedNow && Boolean(upload),
  };
}

function roleTitleOf(slug: string) {
  return slug === GENERAL_ROLE ? "General application" : getPublishedOpening(slug)?.title;
}
