import { ButtonLink } from "@/components/ui/ButtonLink";
import { enquiryHref } from "@/features/navigation/site";
import styles from "./EnquiryCta.module.css";

type EnquiryCtaProps = {
  id: string;
  title?: string;
  body?: string;
  action?: string;
  /** Defaults to the enquiry form; careers pages point it at openings. */
  href?: string;
};

/**
 * Closing enquiry block for inner pages: heading on the left, a short line
 * and the action in columns 6–11. Leads to the enquiry form unless `href`
 * says otherwise.
 */
export function EnquiryCta({
  id,
  title = "Planning something similar?",
  body = "Tell us what you have in mind and where it stands. We will come back with clear next steps.",
  action = "Discuss a project",
  href = enquiryHref,
}: EnquiryCtaProps) {
  return (
    <section className={`grid ${styles.cta}`} aria-labelledby={id}>
      <h2 id={id} className={`text-h2 ${styles.title}`}>
        {title}
      </h2>
      <div className={styles.body}>
        <p>{body}</p>
        <ButtonLink href={href}>{action}</ButtonLink>
      </div>
    </section>
  );
}
