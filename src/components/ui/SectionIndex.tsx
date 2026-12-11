import { SiteLink } from "./SiteLink";
import styles from "./SectionIndex.module.css";

export type SectionIndexItem = {
  /** id of the heading the link lands on. */
  id: string;
  label: string;
};

type SectionIndexProps = {
  /** Accessible name of the navigation landmark, e.g. "On this page". */
  label: string;
  items: readonly SectionIndexItem[];
  /** Number the entries (01, 02…), for ordered guides. */
  numbered?: boolean;
  className?: string;
};

/**
 * In-page contents. Callers build `items` from the sections they actually
 * render, so every link lands on a heading that exists. Same-page links go
 * through SiteLink, which scrolls (respecting scroll-margin for the fixed
 * header), updates the URL and moves focus to the heading.
 */
export function SectionIndex({ label, items, numbered = false, className }: SectionIndexProps) {
  if (items.length < 2) return null;
  return (
    <nav aria-label={label} className={[styles.index, className].filter(Boolean).join(" ")}>
      <ol className={styles.list} data-numbered={numbered || undefined}>
        {items.map((item, index) => (
          <li key={item.id}>
            <SiteLink href={`#${item.id}`} className={styles.link}>
              {numbered && (
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span className={styles.label}>{item.label}</span>
              <span className={styles.arrow} aria-hidden="true">
                ↓
              </span>
            </SiteLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
