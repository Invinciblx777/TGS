import { contactDetails } from "@/features/navigation/contact-details";
import { about } from "@/features/about/content";
import { careers } from "@/features/careers/content";
import { socialProfiles } from "@/features/navigation/social";
import { usesFixtures } from "@/features/projects/collection";
import styles from "./TestBuildNotice.module.css";

/** True only in the test build (npm run build:test), where fixtures replace real data. */
export const isTestBuild =
  usesFixtures ||
  contactDetails.source === "fixtures" ||
  about?.source === "fixtures" ||
  careers?.source === "fixtures" ||
  socialProfiles.source === "fixtures";

/**
 * Banner across the top of every page of the test build, so screenshots and
 * shared links can't be mistaken for the real site.
 */
export function TestBuildNotice() {
  if (!isTestBuild) return null;
  return (
    <p className={styles.notice} role="note">
      Test build. Projects, services, company story, approach, careers, openings, recognition, social
      links, contact details, form delivery and analytics are synthetic fixtures, not TGS content.
    </p>
  );
}
