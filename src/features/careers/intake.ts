import "server-only";
import path from "node:path";
import { careers } from "@/features/careers/content";
import { testIntake } from "@/features/careers/test-intake";
import { clamdScanner } from "./scanner";
import { filesystemStorage } from "./storage";
import type { ApplicationDelivery, ApplicationIntake, SpamCheck } from "./intake-types";

/**
 * Online applications are accepted only when every part is in place:
 *
 * 1. Approved applicant privacy wording (careers data: applications.privacy)
 * 2. HR destination: RECRUITMENT_WEBHOOK_URL (https) and RECRUITMENT_WEBHOOK_TOKEN
 * 3. Private storage: RECRUITMENT_STORAGE_DIR (absolute, outside the app's public files)
 * 4. Malware scanning: RECRUITMENT_CLAMD ("host:port" of a ClamAV daemon)
 * 5. Spam protection: TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY
 *
 * These are separate from the enquiry settings, so recruitment credentials
 * never reach the enquiry endpoint and the other way round. Without any one
 * of them the site says online applications are unavailable and shows no
 * upload field. See docs/applications.md.
 */
const TIMEOUT_MS = 20_000;
let reported = false;

function webhookDelivery(url: URL, token: string): ApplicationDelivery {
  return {
    name: "webhook",
    async deliver(application, bytes) {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Idempotency-Key": application.submissionId,
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            type: "job-application",
            ...application,
            resume: { ...application.resume, contentBase64: Buffer.from(bytes).toString("base64") },
          }),
          signal: AbortSignal.timeout(TIMEOUT_MS),
          cache: "no-store",
        });
        if (!response.ok) {
          console.error(`[applications] HR webhook answered ${response.status} for ${application.submissionId}`);
          return { ok: false };
        }
        const body = (await response.json().catch(() => null)) as { reference?: unknown } | null;
        const reference =
          typeof body?.reference === "string" && body.reference
            ? body.reference
            : application.submissionId.slice(0, 8).toUpperCase();
        return { ok: true, reference };
      } catch (error) {
        console.error(`[applications] HR webhook failed for ${application.submissionId}:`, (error as Error).name);
        return { ok: false };
      }
    },
  };
}

function turnstile(siteKey: string, secret: string): SpamCheck {
  return {
    name: "turnstile",
    widget: { siteKey },
    async verify({ token, ip, submissionId }) {
      if (!token) return false;
      try {
        const body = new URLSearchParams({ secret, response: token, idempotency_key: submissionId });
        if (ip) body.set("remoteip", ip);
        const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          body,
          signal: AbortSignal.timeout(10_000),
          cache: "no-store",
        });
        const result = (await response.json()) as { success?: boolean };
        return result.success === true;
      } catch {
        return false;
      }
    },
  };
}

function productionIntake(): ApplicationIntake | null {
  const env = process.env;
  const missing: string[] = [];

  if (!careers?.applications.privacy) missing.push("approved applicant privacy wording");

  let webhook: URL | null = null;
  try {
    webhook = env.RECRUITMENT_WEBHOOK_URL ? new URL(env.RECRUITMENT_WEBHOOK_URL.trim()) : null;
  } catch {
    webhook = null;
  }
  const token = env.RECRUITMENT_WEBHOOK_TOKEN?.trim();
  if (!webhook || webhook.protocol !== "https:" || !token) missing.push("RECRUITMENT_WEBHOOK_URL (https) and RECRUITMENT_WEBHOOK_TOKEN");

  const dir = env.RECRUITMENT_STORAGE_DIR?.trim();
  const publicDirs = ["public", ".next", ".next-test"].map((name) => path.join(/*turbopackIgnore: true*/ process.cwd(), name));
  const storageOk =
    dir && path.isAbsolute(dir) && !publicDirs.some((blocked) => path.resolve(dir).startsWith(blocked));
  if (!storageOk) missing.push("RECRUITMENT_STORAGE_DIR (absolute, not web-served)");

  const [clamHost, clamPort] = (env.RECRUITMENT_CLAMD ?? "").split(":");
  const port = Number(clamPort);
  if (!clamHost || !Number.isInteger(port) || port <= 0) missing.push("RECRUITMENT_CLAMD (host:port)");

  const siteKey = env.TURNSTILE_SITE_KEY?.trim();
  const secret = env.TURNSTILE_SECRET_KEY?.trim();
  if (!siteKey || !secret) missing.push("TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY");

  if (missing.length > 0) {
    if (careers && !reported) {
      reported = true;
      console.info(`[applications] Online applications are off. Missing: ${missing.join("; ")}.`);
    }
    return null;
  }

  return {
    storage: filesystemStorage(dir!),
    scanner: clamdScanner(clamHost, port),
    spam: turnstile(siteKey!, secret!),
    delivery: webhookDelivery(webhook!, token!),
  };
}

/** The configured intake, or null when online applications are unavailable. */
export function getApplicationIntake(): ApplicationIntake | null {
  if (!careers) return null;
  return testIntake ? testIntake(productionIntake) : productionIntake();
}
