import type { AnalyticsProvider } from "./types";

/**
 * The analytics service, or null for none. TGS has not chosen a provider,
 * so production sends no analytics and shows no consent controls.
 * See types.ts for how to add one, and docs/feature-map.md §8 for the
 * decision TGS needs to make.
 *
 * In the test build this module is replaced by
 * test/fixtures/analytics-provider.ts, a recorder that posts page views to a
 * receiver on the tester's own computer (test/analytics-receiver.mjs).
 */
export const analyticsProvider: AnalyticsProvider | null = null;
