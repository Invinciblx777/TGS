"use client";

import { useId, useRef, useState } from "react";
import styles from "./FeaturedWork.module.css";

type Panel = { id: string; label: string; content: React.ReactNode };

/**
 * Completed / Ongoing switch (WAI-ARIA tabs: arrow keys, Home and End).
 * Without JavaScript the tabs are hidden and both panels are shown (see the
 * noscript styles in the root layout).
 */
export function FeaturedTabs({ panels }: { panels: readonly Panel[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + panels.length) % panels.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: panels.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
  };

  return (
    <>
      <div className={`grid ${styles.tabsRow}`} data-featured-tabs="">
        <div role="tablist" aria-label="Featured projects by status" className={styles.tabs} onKeyDown={onKeyDown}>
          {panels.map((panel, index) => (
            <button
              key={panel.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${panel.id}`}
              aria-selected={index === active}
              aria-controls={`${baseId}-panel-${panel.id}`}
              tabIndex={index === active ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(index)}
            >
              {panel.label}
            </button>
          ))}
        </div>
      </div>
      {panels.map((panel, index) => (
        <div
          key={panel.id}
          role="tabpanel"
          id={`${baseId}-panel-${panel.id}`}
          aria-labelledby={`${baseId}-tab-${panel.id}`}
          hidden={index !== active}
          data-featured-panel=""
          className={styles.panel}
        >
          {panel.content}
        </div>
      ))}
    </>
  );
}
