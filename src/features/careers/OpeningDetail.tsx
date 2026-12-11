import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageIntro } from "@/components/ui/PageIntro";
import { SiteLink } from "@/components/ui/SiteLink";
import { contact } from "@/features/navigation/site";
import { applyHref, closingDate } from "./content";
import type { Opening } from "./types";
import styles from "./Careers.module.css";

export type IntakeStatus = "open" | "unavailable" | "closed";

/**
 * One opening (C7): enough to decide whether to apply. Facts and the
 * intake status sit beside the description on wide screens and directly
 * under the summary on phones, so the status is never below the fold.
 * Each state says plainly what the applicant can do:
 *   open         – Apply for this role (carries the role into the form)
 *   unavailable  – the role is open but online applications are not
 *   closed       – applications have closed; see current openings
 */
export function OpeningDetail({ opening, status }: { opening: Opening; status: IntakeStatus }) {
  const facts = [
    opening.location && { term: "Location", value: opening.location },
    opening.workArrangement && { term: "Work arrangement", value: opening.workArrangement },
    opening.employmentType && { term: "Employment type", value: opening.employmentType },
    opening.team && { term: "Team", value: opening.team },
    opening.closesAt && { term: status === "closed" ? "Closed" : "Closing date", value: closingDate(opening.closesAt) },
  ].filter((fact): fact is { term: string; value: string } => Boolean(fact));

  return (
    <article aria-labelledby="opening-title">
      <PageIntro
        title={opening.title}
        titleId="opening-title"
        label="Opening"
        eyebrow={
          <Breadcrumb
            trail={[{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }, { label: "Openings", href: "/careers/openings" }]}
            current={opening.title}
          />
        }
      >
        <p>{opening.summary}</p>
      </PageIntro>

      <div className={`grid ${styles.role}`}>
        <aside className={styles.roleAside} aria-label="Role summary">
          {facts.length > 0 && (
            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.term}>
                  <dt>{fact.term}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <IntakeNotice opening={opening} status={status} id="intake-status" />
        </aside>

        <div className={styles.roleBody}>
          <RoleList id="responsibilities" title="What you will do" items={opening.responsibilities} />
          <RoleList id="requirements" title="What you need" items={opening.requirements} />
          {opening.desirable && opening.desirable.length > 0 && (
            <RoleList id="desirable" title="Also welcome" items={opening.desirable} />
          )}
          <section aria-labelledby="how-to-apply" className={styles.roleSection}>
            <h2 id="how-to-apply" className={`text-h3 ${styles.roleHeading}`}>
              How to apply
            </h2>
            {opening.howToApply?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <IntakeNotice opening={opening} status={status} id="intake-status-end" />
          </section>
        </div>
      </div>
    </article>
  );
}

function RoleList({ id, title, items }: { id: string; title: string; items: readonly string[] }) {
  return (
    <section aria-labelledby={id} className={styles.roleSection}>
      <h2 id={id} className={`text-h3 ${styles.roleHeading}`}>
        {title}
      </h2>
      <ul className={styles.bullets}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function IntakeNotice({ opening, status, id }: { opening: Opening; status: IntakeStatus; id: string }) {
  if (status === "open") {
    return (
      <div className={styles.intake} data-status="open" id={id}>
        <p className={styles.intakeTitle}>
          Applications open{opening.closesAt ? ` until ${closingDate(opening.closesAt)}` : ""}.
        </p>
        <ButtonLink href={applyHref(opening)}>Apply for this role</ButtonLink>
      </div>
    );
  }
  if (status === "unavailable") {
    return (
      <div className={styles.intake} data-status="unavailable" id={id}>
        <p className={styles.intakeTitle}>Online applications are not open yet.</p>
        <p>
          This role is open, but we cannot receive applications through this website yet.
          {contact.email ? (
            <>
              {" "}
              To apply now, email <a href={`mailto:${contact.email}?subject=${encodeURIComponent(`Application: ${opening.title}`)}`}>{contact.email}</a>{" "}
              with the role title in the subject.
            </>
          ) : (
            " Please check back soon."
          )}
        </p>
      </div>
    );
  }
  return (
    <div className={styles.intake} data-status="closed" id={id}>
      <p className={styles.intakeTitle}>
        Applications for this role have closed{opening.closesAt ? ` (${closingDate(opening.closesAt)})` : ""}.
      </p>
      <p>
        <SiteLink href="/careers/openings" className={styles.inlineLink}>
          See current openings
        </SiteLink>
      </p>
    </div>
  );
}
