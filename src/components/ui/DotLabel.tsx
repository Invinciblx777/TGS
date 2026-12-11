import styles from "./DotLabel.module.css";

type DotLabelProps = {
  children: React.ReactNode;
  as?: "p" | "span" | "div";
  className?: string;
};

/**
 * Small label led by an orange square — taken from the window squares
 * in the TGS mark.
 */
export function DotLabel({ children, as: Tag = "p", className }: DotLabelProps) {
  return (
    <Tag className={[styles.label, className].filter(Boolean).join(" ")}>
      <span className={styles.dot} aria-hidden="true" />
      {children}
    </Tag>
  );
}
