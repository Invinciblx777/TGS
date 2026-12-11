import { DotLabel } from "./DotLabel";
import styles from "./PageIntro.module.css";

type PageIntroProps = {
  title: React.ReactNode;
  label: string;
  /** Optional element above the title, e.g. a breadcrumb. */
  eyebrow?: React.ReactNode;
  /** id for the h1, e.g. to label an <article>. */
  titleId?: string;
  children?: React.ReactNode;
};

/**
 * Opening block of an inner page, after the reference: the h1 at section
 * heading scale, a full-width rule, then the label on the left and the
 * body in columns 6–11.
 */
export function PageIntro({ title, label, eyebrow, titleId, children }: PageIntroProps) {
  return (
    <header className={`grid ${styles.intro}`}>
      {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
      <h1 id={titleId} className={`text-h2 ${styles.title}`}>
        {title}
      </h1>
      <DotLabel className={styles.label}>{label}</DotLabel>
      {children && <div className={styles.body}>{children}</div>}
    </header>
  );
}
