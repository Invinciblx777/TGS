import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FocusHashTarget } from "@/components/ui/FocusHashTarget";
import { PageIntro } from "@/components/ui/PageIntro";
import { SiteLink } from "@/components/ui/SiteLink";
import { ApplicationForm } from "./ApplicationForm";
import type { RoleOption } from "./application-state";
import { closingDate, openingFacts, openingHref } from "./content";
import type { ApplicantPrivacy, Opening } from "./types";
import styles from "./Careers.module.css";

type ApplyPageProps = {
  /** The opening named in ?role=, if it is a published opening. */
  opening?: Opening;
  /** That opening is no longer taking applications. */
  openingClosed: boolean;
  roles: readonly RoleOption[];
  /** Online applications configured (HR destination, storage, scanning, spam check, privacy wording). */
  intakeAvailable: boolean;
  privacy?: ApplicantPrivacy;
  spamWidget?: { siteKey: string };
  submissionId: string;
};

/**
 * /careers/apply (C8). Carries the chosen role into the form. Without a
 * configured intake there is no form and no upload field, only a clear
 * notice; with a closed role the applicant is told before typing anything.
 */
export function ApplyPage({ opening, openingClosed, roles, intakeAvailable, privacy, spamWidget, submissionId }: ApplyPageProps) {
  const selected = opening && !openingClosed ? opening : undefined;
  const title = selected ? `Apply for ${selected.title}` : "Apply to TGS";
  const canApply = intakeAvailable && privacy && roles.length > 0;

  return (
    <>
      <PageIntro
        title={title}
        label="Application"
        eyebrow={
          <Breadcrumb
            trail={[{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }, { label: "Openings", href: "/careers/openings" }]}
            current="Apply"
          />
        }
      >
        <p>
          {selected
            ? "Tell us how to reach you and attach your résumé. It takes a few minutes."
            : "Choose the role you are applying for, tell us how to reach you and attach your résumé."}
        </p>
      </PageIntro>

      <div className={`grid ${styles.apply}`}>
        <aside className={styles.applyAside} aria-label="About this application">
          {selected ? (
            <div className={styles.applyRole}>
              <p className={styles.applyRoleLabel}>Applying for</p>
              <p className="text-h3">{selected.title}</p>
              {openingFacts(selected).length > 0 && <p className={styles.applyFacts}>{openingFacts(selected).join(" · ")}</p>}
              {selected.closesAt && <p className={styles.applyFacts}>Closes {closingDate(selected.closesAt)}</p>}
              <SiteLink href={openingHref(selected)} className={styles.inlineLink}>
                Read the role details
              </SiteLink>
            </div>
          ) : (
            <p>
              <SiteLink href="/careers/openings" className={styles.inlineLink}>
                See current openings
              </SiteLink>
            </p>
          )}
        </aside>

        <section className={styles.applyMain} aria-labelledby="application">
          <h2 id="application" className={`text-h3 ${styles.applyHeading}`}>
            Your application
          </h2>

          {opening && openingClosed && (
            <div className={styles.intake} data-status="closed" role="status">
              <p className={styles.intakeTitle}>Applications for {opening.title} have closed.</p>
              <p>
                {roles.length > 0
                  ? "You can still apply for another role below."
                  : "There are no other roles open for applications right now."}{" "}
                <SiteLink href="/careers/openings" className={styles.inlineLink}>
                  See current openings
                </SiteLink>
              </p>
            </div>
          )}

          {!intakeAvailable || !privacy ? (
            <div className={styles.intake} data-status="unavailable">
              <p className={styles.intakeTitle}>Online applications are not open yet.</p>
              <p>
                We are still setting up a secure way to receive résumés through this website, so please don’t send
                personal details here yet.
              </p>
            </div>
          ) : roles.length === 0 ? (
            !openingClosed && (
              <div className={styles.intake} data-status="closed">
                <p className={styles.intakeTitle}>There are no roles open for applications right now.</p>
                <p>
                  <SiteLink href="/careers/openings" className={styles.inlineLink}>
                    See how we post new roles
                  </SiteLink>
                </p>
              </div>
            )
          ) : (
            canApply && (
              <ApplicationForm
                submissionId={submissionId}
                roles={roles}
                initialRole={selected?.slug ?? (roles.length === 1 ? roles[0].value : "")}
                privacy={{ summary: privacy.summary, retention: privacy.retention }}
                spamWidget={spamWidget}
              />
            )
          )}
        </section>
      </div>
      <FocusHashTarget />
    </>
  );
}
