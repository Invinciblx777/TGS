import styles from "./Disclosure.module.css";

export type DisclosureItem = {
  title: string;
  /** One line shown under the title while closed (optional). */
  summary?: string;
  body: readonly string[];
};

type DisclosureListProps = {
  items: readonly DisclosureItem[];
  className?: string;
};

/**
 * Supporting detail behind native <details> disclosures: keyboard, screen
 * reader and no-JavaScript support come from the browser. Where supported,
 * the panel height animates open (CSS only; instant with reduced motion).
 * Text is in the HTML either way, so find-in-page opens a closed item.
 */
export function DisclosureList({ items, className }: DisclosureListProps) {
  return (
    <ul className={[styles.list, className].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <li key={item.title}>
          <details className={styles.item}>
            <summary className={styles.summary}>
              <span className={styles.heading}>
                <span className={styles.title}>{item.title}</span>
                {item.summary && <span className={styles.lede}>{item.summary}</span>}
              </span>
              <span className={styles.icon} aria-hidden="true" />
            </summary>
            <div className={styles.body}>
              {item.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
