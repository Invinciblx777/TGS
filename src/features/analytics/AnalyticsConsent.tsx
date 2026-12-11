"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { analyticsProvider } from "@/features/analytics/provider";
import { OPEN_EVENT, readConsent, serverConsent, subscribeConsent, writeConsent, type ConsentChoice } from "./consent";
import styles from "./Analytics.module.css";

export function useConsent() {
  return useSyncExternalStore(subscribeConsent, readConsent, serverConsent);
}

/**
 * Records one page view per navigation while analytics is allowed. A
 * navigation is a change of path or query (a filter or page of projects
 * counts); fragment links within a page do not. Only the path is sent:
 * never the query string, form values or file details.
 */
function PageViews({ granted }: { granted: boolean }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const started = useRef(false);
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (!analyticsProvider) return;
    if (!granted) {
      if (started.current) analyticsProvider.stop();
      started.current = false;
      last.current = null;
      return;
    }
    if (!started.current) {
      analyticsProvider.start();
      started.current = true;
    }
    const key = `${pathname}?${search}`;
    if (last.current === key) return;
    last.current = key;
    analyticsProvider.pageView(pathname);
  }, [granted, pathname, search]);

  return null;
}

/**
 * The consent prompt, shown on a first visit (with JavaScript) when an
 * analytics provider is configured, and again from "Analytics settings".
 * It does not block the page. Nothing is sent until the visitor allows it.
 */
export function AnalyticsConsent() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const returnFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const open = () => {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setReopened(true);
      setAnnouncement("");
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  if (!analyticsProvider) return null;
  const name = analyticsProvider.name;
  const visible = consent === "unset" || reopened;

  const close = () => {
    setReopened(false);
    const target = returnFocus.current ?? document.getElementById("main");
    returnFocus.current = null;
    target?.focus({ preventScroll: true });
  };

  const choose = (choice: ConsentChoice) => {
    writeConsent(choice);
    setAnnouncement(choice === "granted" ? "Analytics allowed." : "Analytics turned off. Nothing will be recorded.");
    close();
  };

  return (
    <>
      <Suspense fallback={null}>
        <PageViews granted={consent === "granted"} />
      </Suspense>
      <p role="status" className="visually-hidden">
        {announcement}
      </p>
      {visible && (
        <section
          ref={panel}
          className={`${styles.panel} surface-ink`}
          aria-labelledby="consent-title"
          tabIndex={-1}
          onKeyDown={(event) => {
            if (event.key === "Escape" && reopened) close();
          }}
        >
          <h2 id="consent-title" className={styles.title}>
            Analytics on this website
          </h2>
          <div className={styles.body}>
            <p>
              May we count your visit? With your permission, {name} records which pages are viewed, so we can see what
              is useful. It never receives what you type into forms or any file you send.{" "}
              <Link href="/privacy#analytics">How we use analytics</Link>
            </p>
            {reopened && consent !== "unset" && (
              <p className={styles.current}>
                Currently: {consent === "granted" ? "analytics allowed" : "analytics off"}.
              </p>
            )}
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.button} onClick={() => choose("granted")}>
              Allow analytics
            </button>
            <button type="button" className={styles.button} onClick={() => choose("denied")}>
              Don’t allow
            </button>
            {reopened && (
              <button type="button" className={styles.close} onClick={close}>
                Close
              </button>
            )}
          </div>
        </section>
      )}
    </>
  );
}

/** Footer link to reopen the prompt. Rendered only when a provider is configured. */
export function AnalyticsSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} data-needs-js onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Analytics settings
    </button>
  );
}

/** Inline controls for the privacy notice: the current choice and both options. */
export function ConsentControls() {
  const consent = useConsent();
  const status =
    consent === "granted" ? "Analytics is allowed." : consent === "denied" ? "Analytics is off." : consent === "unset" ? "You have not chosen yet, so analytics is off." : "";
  return (
    <div className={styles.controls} data-needs-js>
      <p role="status">{status}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} aria-pressed={consent === "granted"} onClick={() => writeConsent("granted")}>
          Allow analytics
        </button>
        <button type="button" className={styles.button} aria-pressed={consent === "denied"} onClick={() => writeConsent("denied")}>
          Turn analytics off
        </button>
      </div>
    </div>
  );
}
