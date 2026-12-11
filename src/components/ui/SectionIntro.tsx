import { DotLabel } from "./DotLabel";
import { Reveal } from "./Reveal";
import styles from "./SectionIntro.module.css";

type SectionIntroProps = {
  id: string;
  title: string;
  label: string;
  children?: React.ReactNode;
};

/**
 * Heading across eight columns; label below it on the left; body copy in
 * columns 6–11 aligned to the label (reference section-intro grid).
 */
export function SectionIntro({ id, title, label, children }: SectionIntroProps) {
  return (
    <div className={`grid ${styles.intro}`}>
      <Reveal className={styles.title} rise={false}>
        <h2 id={id} className="text-h2">
          {title}
        </h2>
      </Reveal>
      <Reveal className={styles.label} delay={0.08}>
        <DotLabel>{label}</DotLabel>
      </Reveal>
      {children && (
        <Reveal className={styles.body} delay={0.16}>
          {children}
        </Reveal>
      )}
    </div>
  );
}
