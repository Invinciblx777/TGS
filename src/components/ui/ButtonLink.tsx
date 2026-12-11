import { SiteLink } from "./SiteLink";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  /** primary = orange action with ink text; text = underlined inline action. */
  variant?: "primary" | "text";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <SiteLink
      href={href}
      onClick={onClick}
      className={[styles.button, styles[variant], className].filter(Boolean).join(" ")}
    >
      <span className={styles.label}>{children}</span>
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </SiteLink>
  );
}
