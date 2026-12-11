import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageIntro } from "@/components/ui/PageIntro";
import { SiteLink } from "@/components/ui/SiteLink";
import { social } from "@/features/navigation/site";
import { OpeningList } from "./OpeningList";
import type { CareersContent, Opening } from "./types";
import styles from "./Careers.module.css";

type OpeningsPageProps = {
  careers: CareersContent;
  openings: readonly Opening[];
  intakeAvailable: boolean;
};

/**
 * Current openings (C7). With none, the page stays useful: it says so
 * plainly, then offers what an applicant can still do (a general
 * application when TGS takes them, the careers pathways, following TGS).
 */
export function OpeningsPage({ careers, openings, intakeAvailable }: OpeningsPageProps) {
  const count = openings.length;
  const talent = careers.applications.talentCommunity && intakeAvailable;
  const pathways = (careers.pathways?.items ?? []).filter((pathway) => pathway.href !== "/careers/openings");

  return (
    <>
      <PageIntro
        title="Current openings"
        label="Careers"
        eyebrow={<Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }]} current="Openings" />}
      >
        <p>
          {count === 0
            ? "There are no openings at the moment."
            : `${count === 1 ? "1 role is" : `${count} roles are`} open for applications. Choose a role to read what it involves and how to apply.`}
        </p>
      </PageIntro>

      {count > 0 ? (
        <section className={`grid ${styles.openingsSection}`} aria-label="Open roles">
          <div className={styles.openingsList}>
            <OpeningList openings={openings} />
          </div>
          {talent && (
            <p className={styles.openingsNote}>
              Not the right fit?{" "}
              <SiteLink href="/careers/apply" className={styles.inlineLink}>
                Send a general application
              </SiteLink>{" "}
              and we will keep it on file for future roles.
            </p>
          )}
        </section>
      ) : (
        <section className={`grid ${styles.openingsSection}`} aria-labelledby="no-openings">
          <div className={styles.empty}>
            <h2 id="no-openings" className="text-h3">
              We are not hiring for a specific role right now.
            </h2>
            <p>New roles are posted on this page first, with what each involves and how to apply.</p>
            <ul className={styles.emptyOptions}>
              {talent && (
                <li>
                  <SiteLink href="/careers/apply" className={styles.emptyOption}>
                    <span>Join our talent community</span>
                    <span className={styles.emptyHint}>Send your résumé and we will contact you when a suitable role opens.</span>
                  </SiteLink>
                </li>
              )}
              {pathways.map((pathway) => {
                const external = pathway.href.startsWith("https://");
                return (
                  <li key={pathway.title}>
                    <SiteLink
                      href={pathway.href}
                      className={styles.emptyOption}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span>
                        {pathway.title}
                        {external && <span className="visually-hidden"> (opens in a new tab)</span>}
                      </span>
                      <span className={styles.emptyHint}>{pathway.description}</span>
                    </SiteLink>
                  </li>
                );
              })}
              <li>
                <SiteLink href="/careers" className={styles.emptyOption}>
                  <span>Working at TGS</span>
                  <span className={styles.emptyHint}>How we work, what we offer and how we develop our people.</span>
                </SiteLink>
              </li>
              {social.map((profile) => (
                <li key={profile.network}>
                  <a href={profile.href} className={styles.emptyOption} target="_blank" rel="noopener noreferrer">
                    <span>
                      Follow TGS on {profile.network}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </span>
                    <span className={styles.emptyHint}>Hear about new roles as they are posted.</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
