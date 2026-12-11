import { analyticsProvider } from "@/features/analytics/provider";

/**
 * The visitor's analytics choice, kept in localStorage on their device
 * (never a cookie, never sent to the server). Stored with the provider's
 * consentVersion, so changing provider or purpose asks again.
 */
export const CONSENT_KEY = "tgs:analytics-consent";
const CHANGE_EVENT = "tgs:analytics-consent-change";
export const OPEN_EVENT = "tgs:analytics-settings-open";

export type ConsentChoice = "granted" | "denied";
/** "unset" = not asked yet; "unknown" = server render or storage unavailable before hydration. */
export type ConsentState = ConsentChoice | "unset" | "unknown";

/** Fallback when storage is blocked: the choice lasts for this page load only. */
let pageChoice: ConsentChoice | null = null;

export function readConsent(): ConsentState {
  if (!analyticsProvider) return "denied";
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return "unset";
    const stored = JSON.parse(raw) as { choice?: string; version?: string };
    if (stored.version !== analyticsProvider.consentVersion) return "unset";
    return stored.choice === "granted" || stored.choice === "denied" ? stored.choice : "unset";
  } catch {
    // Storage blocked: nothing is remembered between pages; ask again on the next load.
    return pageChoice ?? "unset";
  }
}

export function writeConsent(choice: ConsentChoice) {
  if (!analyticsProvider) return;
  pageChoice = choice;
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ choice, version: analyticsProvider.consentVersion, at: new Date().toISOString().slice(0, 10) }),
    );
  } catch {
    // Storage blocked: the choice applies to this page only.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: choice }));
}

/** For useSyncExternalStore: this tab's changes and other tabs' (storage event). */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export const serverConsent = (): ConsentState => "unknown";
