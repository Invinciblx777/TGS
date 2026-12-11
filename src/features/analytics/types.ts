/**
 * The one integration point for a web analytics service. TGS has not chosen
 * one, so production has none (provider.ts exports null) and the site shows
 * no consent controls and sends nothing.
 *
 * To add a service, implement this type in provider.ts. The consent flow
 * calls `start` only after the visitor allows analytics, `pageView` once
 * for each page they go to while it is allowed, and `stop` when they
 * withdraw. Update the privacy wording (`privacy`) with the service's own
 * facts before launch.
 */
export type AnalyticsProvider = {
  /** Name shown to visitors, e.g. "Plausible Analytics". */
  name: string;
  /**
   * Stored with the visitor's choice. Change it (e.g. when switching
   * service or what is collected) and everyone is asked again.
   */
  consentVersion: string;
  /**
   * Privacy notice sentences: who runs the service, what it records, where
   * the data is held, for how long, and any cookies it sets.
   */
  privacy: readonly string[];
  /** Called after consent, at most once per page load: load the service's script. */
  start(): void;
  /** Record one page view. `path` is the page address only: no query string, no fragment. */
  pageView(path: string): void;
  /** Called on withdrawal: stop recording and remove anything the service stored. */
  stop(): void;
};
