import { ButtonLink } from "@/components/ui/ButtonLink";
import { DotLabel } from "@/components/ui/DotLabel";
import { SiteLink } from "@/components/ui/SiteLink";
import { Logo } from "@/components/ui/Logo";
import { AnalyticsSettingsButton } from "@/features/analytics/AnalyticsConsent";
import { analyticsProvider } from "@/features/analytics/provider";
import { imageCredits } from "@/features/home/images";
import { BackToTop } from "./BackToTop";
import { contact, enquiryHref, footerNav, primaryNav, social, telHref } from "./site";
import styles from "./SiteFooter.module.css";

/**
 * Shared footer on every page. The id "contact" keeps older /#contact
 * links working on the homepage. Contact details appear only when
 * verified (see contact-details.ts), and the social row only when TGS has
 * confirmed at least one profile (see social.ts).
 */
export function SiteFooter() {
  const hasDetails = Boolean(contact.email || contact.phone);

  return (
    <footer id="contact" className={`${styles.footer} surface-ink`} aria-labelledby="contact-title">
      <div className={`grid ${styles.intro}`}>
        <h2 id="contact-title" className={`text-h2 ${styles.title}`}>
          Start with a conversation.
        </h2>
        <DotLabel className={styles.label}>Contact</DotLabel>
        <div className={styles.body}>
          <p>
            Tell us what you are planning and where it stands today. We will come back with
            clear next steps.
          </p>
          {hasDetails && (
            <dl className={styles.details}>
              {contact.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </dd>
                </div>
              )}
              {contact.phone && (
                <div>
                  <dt>Telephone</dt>
                  <dd>
                    <a href={telHref(contact.phone)}>{contact.phone}</a>
                  </dd>
                </div>
              )}
            </dl>
          )}
          <div>
            <ButtonLink href={enquiryHref}>Send an enquiry</ButtonLink>
          </div>
        </div>
      </div>

      <div className={`grid ${styles.base}`}>
        <SiteLink href="/" className={styles.logo}>
          <Logo variant="dark" width={184} />
        </SiteLink>

        <div className={styles.links}>
          <nav aria-label="Footer" className={styles.nav}>
            <ul>
              {[...primaryNav, ...footerNav].map((item) => (
                <li key={item.href}>
                  <SiteLink href={item.href}>{item.label}</SiteLink>
                </li>
              ))}
            </ul>
          </nav>

          {social.length > 0 && (
            <div className={styles.social}>
              <h2 id="social-title" className={styles.socialTitle}>
                Follow TGS
              </h2>
              <ul aria-labelledby="social-title">
                {social.map((profile) => (
                  <li key={profile.network}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.network}: TGS Construction profile (opens in a new tab)`}
                    >
                      {profile.network}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className={styles.credits}>
          <p className={styles.creditsTitle}>Image credits</p>
          <ul>
            {imageCredits.map((credit) => (
              <li key={credit.source}>
                {credit.subject} —{" "}
                <a href={credit.source} target="_blank" rel="noopener noreferrer">
                  {credit.author}, {credit.license}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                . {credit.note}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.utility}>
          <p className={styles.legal}>© TGS Construction</p>
          <ul className={styles.utilityLinks}>
            {analyticsProvider && (
              <li>
                <AnalyticsSettingsButton className={styles.utilityLink} />
              </li>
            )}
            <li>
              <BackToTop className={styles.utilityLink} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
