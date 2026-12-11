import { SiteLink } from "@/components/ui/SiteLink";
import { closingDate, openingFacts, openingHref } from "./content";
import type { Opening } from "./types";
import styles from "./Careers.module.css";

/**
 * Openings as rule-separated rows after the reference's list: title on the
 * left, closing date right-aligned, facts beneath. The whole row is one link.
 */
export function OpeningList({ openings, headingLevel = 2 }: { openings: readonly Opening[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className={styles.openings}>
      {openings.map((opening) => {
        const facts = openingFacts(opening);
        return (
          <li key={opening.slug}>
            <SiteLink href={openingHref(opening)} className={styles.opening}>
              <Heading className={`text-h3 ${styles.openingTitle}`}>{opening.title}</Heading>
              {facts.length > 0 && <p className={styles.openingFacts}>{facts.join(" · ")}</p>}
              <p className={styles.openingClose}>
                {opening.closesAt ? `Closes ${closingDate(opening.closesAt)}` : "Open until filled"}
              </p>
              <span className={styles.openingArrow} aria-hidden="true">
                →
              </span>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}
