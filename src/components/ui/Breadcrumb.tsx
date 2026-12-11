import { SiteLink } from "@/components/ui/SiteLink";
import { JsonLd } from "@/features/seo/JsonLd";
import { breadcrumbData, type Crumb } from "@/features/seo/structured-data";
import styles from "./Breadcrumb.module.css";

type BreadcrumbProps = {
  /**
   * Ancestor pages, outermost first. `link` replaces the default link when
   * the visible link needs special behaviour (e.g. returning to the
   * filtered projects list); `href` is still the page's canonical address.
   */
  trail: readonly (Crumb & { link?: React.ReactNode })[];
  /** Title of the current page (not a link). */
  current: string;
  className?: string;
};

/**
 * Breadcrumb trail for pages inside a section (case studies, service pages).
 * The same trail is published as BreadcrumbList structured data.
 */
export function Breadcrumb({ trail, current, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={[styles.crumbs, className].filter(Boolean).join(" ")}>
      <ol>
        {trail.map((crumb) => (
          <li key={crumb.href}>{crumb.link ?? <SiteLink href={crumb.href}>{crumb.label}</SiteLink>}</li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
      <JsonLd data={breadcrumbData(trail, current)} />
    </nav>
  );
}
