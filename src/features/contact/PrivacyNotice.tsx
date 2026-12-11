import Link from "next/link";
import { FocusHashTarget } from "@/components/ui/FocusHashTarget";
import { PageIntro } from "@/components/ui/PageIntro";
import { about } from "@/features/about/content";
import { ConsentControls } from "@/features/analytics/AnalyticsConsent";
import { CONSENT_KEY } from "@/features/analytics/consent";
import { analyticsProvider } from "@/features/analytics/provider";
import { careers } from "@/features/careers/content";
import { contact } from "@/features/navigation/site";
import styles from "./PrivacyNotice.module.css";

/** Last time this notice was checked against how the site works. */
const UPDATED = "11 December 2026";

function Pending({ children }: { children: React.ReactNode }) {
  return (
    <p className={styles.pending}>
      <span className={styles.pendingTag}>Awaiting TGS confirmation</span> {children}
    </p>
  );
}

const videos = [careers?.culture?.video, about?.community?.video];
const usesYouTube = videos.some((video) => video?.source.kind === "youtube");

/**
 * Factual privacy notice for the website as built. Statements here describe
 * the code: no cookies, one session-storage item for the projects list,
 * analytics only with consent and only when a provider is configured
 * (none in production), enquiries forwarded server-side and not stored by
 * the site, and a map and videos that load only on request. The job
 * applications section appears with TGS's approved applicant wording. Items
 * marked "Awaiting TGS confirmation" need TGS's own wording before launch
 * (listed in docs/feature-map.md).
 */
export function PrivacyNotice() {
  return (
    <>
      <PageIntro title="Privacy notice" label="Privacy">
        <p>How this website handles information about you. Last updated {UPDATED}.</p>
      </PageIntro>

      <div className={`grid ${styles.layout}`}>
        <div className={styles.body}>
          <section aria-labelledby="privacy-who">
            <h2 id="privacy-who">Who we are</h2>
            <p>This website belongs to TGS Construction.</p>
            <Pending>Registered business name, business number and postal address.</Pending>
          </section>

          <section aria-labelledby="privacy-enquiries">
            <h2 id="privacy-enquiries">Enquiries</h2>
            <p>
              When you send an enquiry we receive your name, email address, telephone number if you
              give one, and your message. We use them only to reply to you about your enquiry.
            </p>
            <p>
              Your enquiry is passed from our web server to the service TGS uses to receive
              enquiries. This website does not keep its own copy of your message.
            </p>
            <Pending>
              The service that receives enquiries, where it stores them, and how long TGS keeps
              enquiries before deleting them.
            </Pending>
          </section>

          {careers?.applications.privacy && (
            <section aria-labelledby="applications">
              <h2 id="applications">Job applications</h2>
              <p>
                When you apply for a role we receive your name, email address, telephone number, the role you
                chose and your résumé. The résumé is checked for malware, kept in private storage that is not part
                of the public website, and sent with your details to the TGS team that handles recruitment.
              </p>
              {careers.applications.privacy.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{careers.applications.privacy.retention}</p>
            </section>
          )}

          <section aria-labelledby="privacy-cookies">
            <h2 id="privacy-cookies">Cookies and storage</h2>
            <p>This website does not set cookies.</p>
            <p>
              So that “Back to projects” returns you to the filtered page of projects you were viewing, your browser
              keeps the address of that page in its session storage. It stays on your device, is never sent to us, and
              is deleted when you close the tab.
            </p>
            {analyticsProvider && (
              <p>
                Once you choose whether to allow analytics, your browser keeps that choice and the date in its local
                storage (as “{CONSENT_KEY}”), so we do not ask on every page. It stays on your device and is never sent
                to us. You can change it below or with “Analytics settings” at the foot of every page. Clearing this
                site’s data in your browser removes it, and we will ask again.
              </p>
            )}
          </section>

          <section aria-labelledby="analytics">
            <h2 id="analytics">Analytics</h2>
            {analyticsProvider ? (
              <>
                <p>
                  With your permission, we use {analyticsProvider.name} to count how often each page is viewed. Only the
                  page address is recorded, without anything after a “?” in it. What you type into forms, and anything
                  about a résumé or other file you send, is never included.
                </p>
                {analyticsProvider.privacy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  Until you choose, and whenever analytics is off, nothing is sent to {analyticsProvider.name}. Without
                  JavaScript, analytics never runs.
                </p>
                <ConsentControls />
              </>
            ) : (
              <p>This website does not use analytics, advertising or tracking tools.</p>
            )}
          </section>

          <section aria-labelledby="privacy-embeds">
            <h2 id="privacy-embeds">Maps and video</h2>
            <p>
              If our contact page shows a map, the map loads only when you choose to show it. At that
              point the map provider receives a request from your browser under its own privacy
              policy.
            </p>
            {usesYouTube && (
              <p>
                Videos hosted on YouTube load only when you choose to play them. YouTube then receives a request
                from your browser under its own privacy policy.
              </p>
            )}
          </section>

          <section aria-labelledby="privacy-hosting">
            <h2 id="privacy-hosting">Hosting</h2>
            <p>
              Like any website, our hosting provider receives technical details with each request,
              such as your IP address and browser type, so it can deliver pages and protect the
              site.
            </p>
            <Pending>Hosting provider and how long it keeps server logs.</Pending>
          </section>

          <section aria-labelledby="privacy-links">
            <h2 id="privacy-links">Links to other websites</h2>
            <p>
              Image credits link to Wikimedia Commons. Other websites have their own privacy
              policies.
            </p>
          </section>

          <section aria-labelledby="privacy-rights">
            <h2 id="privacy-rights">Your information</h2>
            <p>You can ask what we hold about you, and ask us to correct or delete it.</p>
            {contact.email ? (
              <p>
                Email <a href={`mailto:${contact.email}`}>{contact.email}</a>.
              </p>
            ) : (
              <Pending>
                The contact for privacy requests, the response time, and the privacy law and
                regulator that apply to TGS.
              </Pending>
            )}
          </section>

          <p className={styles.back}>
            <Link href="/contact">Back to contact</Link>
          </p>
        </div>
      </div>
      <FocusHashTarget />
    </>
  );
}
