import { SiteLink } from "@/components/ui/SiteLink";
import { serviceHref } from "./collection";
import type { Service } from "./types";
import styles from "./ServiceList.module.css";

type ServiceListProps = {
  services: readonly Service[];
  /** index: numbered rows with the summary (/services). compact: names only (homepage, /about). */
  variant: "index" | "compact";
  headingLevel?: 2 | 3;
  className?: string;
};

/**
 * Scannable list of disciplines. Each row is one link to the service page,
 * so the whole row is the target on touch screens.
 */
export function ServiceList({ services, variant, headingLevel = 3, className }: ServiceListProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className={[styles.list, className].filter(Boolean).join(" ")} data-variant={variant}>
      {services.map((service, index) => (
        <li key={service.slug}>
          <SiteLink href={serviceHref(service)} className={styles.row}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <Heading className={variant === "index" ? `text-h3 ${styles.title}` : styles.title}>
              {service.title}
            </Heading>
            {variant === "index" && <p className={styles.summary}>{service.summary}</p>}
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </SiteLink>
        </li>
      ))}
    </ol>
  );
}
