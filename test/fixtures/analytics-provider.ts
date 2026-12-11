import type { AnalyticsProvider } from "@/features/analytics/types";

/**
 * Fixture analytics provider for the test build: a recorder that sends each
 * page view to a receiver on the tester's own computer
 * (node test/analytics-receiver.mjs, port 4320 by default). It exists so the
 * consent flow can be checked from network activity: before consent and
 * after withdrawal, nothing at all goes to the receiver.
 *
 * `start` loads a small script from the receiver, as a real service's
 * snippet would, so a premature start would also be visible.
 */
const RECEIVER = process.env.NEXT_PUBLIC_TGS_TEST_ANALYTICS_URL || "http://127.0.0.1:4320";

export const analyticsProvider: AnalyticsProvider = {
  name: "the fixture recorder",
  consentVersion: "fixture-1",
  privacy: [
    "Fixture wording: in this test build, page views go to a recorder running on the tester’s own computer. It sets no cookies and keeps nothing after the test.",
  ],
  start() {
    if (document.querySelector("script[data-fixture-recorder]")) return;
    const script = document.createElement("script");
    script.src = `${RECEIVER}/recorder.js`;
    script.async = true;
    script.dataset.fixtureRecorder = "";
    document.head.append(script);
  },
  pageView(path) {
    void fetch(`${RECEIVER}/collect`, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "content-type": "text/plain" },
      body: JSON.stringify({ type: "pageview", path, at: new Date().toISOString() }),
    }).catch(() => {});
  },
  stop() {
    document.querySelector("script[data-fixture-recorder]")?.remove();
  },
};
