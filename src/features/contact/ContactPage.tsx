import { DotLabel } from "@/components/ui/DotLabel";
import { PageIntro } from "@/components/ui/PageIntro";
import { contact, telHref } from "@/features/navigation/site";
import { ContactMap } from "./ContactMap";
import { EnquiryForm } from "./EnquiryForm";
import { FocusHashTarget } from "@/components/ui/FocusHashTarget";
import styles from "./ContactPage.module.css";

type ContactPageProps = {
  /** True only when a delivery adapter is configured on the server. */
  deliveryAvailable: boolean;
  submissionId: string;
};

/**
 * Contact details on the left; the enquiry form, or a notice that online
 * enquiries are unavailable, on the right. Only verified details are shown,
 * and the form is not shown unless enquiries can be delivered.
 */
export function ContactPage({ deliveryAvailable, submissionId }: ContactPageProps) {
  const { email, phone, address, map } = contact;
  const hasDetails = Boolean(email || phone || address);

  return (
    <>
      <PageIntro title="Let’s talk about your project" label="Contact">
        <p>
          Tell us what you are planning, where it is and how far it has come. We will come back
          with clear next steps.
        </p>
      </PageIntro>

      <div className={`grid ${styles.layout}`}>
        {hasDetails && (
          <aside className={styles.details} aria-labelledby="details-title">
            <h2 id="details-title" className={styles.sectionLabel}>
              <DotLabel as="span">Speak with our team</DotLabel>
            </h2>
            <ul className={styles.list}>
              {phone && (
                <li>
                  <span className={styles.term}>Telephone</span>
                  <a href={telHref(phone)}>{phone}</a>
                </li>
              )}
              {email && (
                <li>
                  <span className={styles.term}>Email</span>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
              {address && (
                <li>
                  <span className={styles.term}>Office</span>
                  <address>
                    {address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </li>
              )}
            </ul>
            {map && address && <ContactMap map={map} address={address} />}
          </aside>
        )}

        <section className={styles.enquire} aria-labelledby="enquire">
          <h2 id="enquire" className={`text-h2 ${styles.enquireTitle}`}>
            Send an enquiry
          </h2>
          {deliveryAvailable ? (
            <EnquiryForm submissionId={submissionId} />
          ) : (
            <div className={styles.unavailable}>
              <p className={styles.unavailableTitle}>Online enquiries are temporarily unavailable.</p>
              <p>
                We are still setting up a secure way to receive enquiries through this website, so
                please don’t send personal details here yet.
              </p>
              {email || phone ? (
                <p>
                  In the meantime, contact us{" "}
                  {phone && (
                    <>
                      on <a href={telHref(phone)}>{phone}</a>
                    </>
                  )}
                  {phone && email && " or "}
                  {email && (
                    <>
                      at <a href={`mailto:${email}`}>{email}</a>
                    </>
                  )}
                  .
                </p>
              ) : (
                <p>Please check back soon.</p>
              )}
            </div>
          )}
        </section>
      </div>
      <FocusHashTarget id="enquire" />
    </>
  );
}
