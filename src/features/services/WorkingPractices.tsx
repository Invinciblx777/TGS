import { DisclosureList } from "@/components/ui/Disclosure";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { workingPractices } from "./collection";
import styles from "./ServicePage.module.css";

/** "How we work" (feature map P7): shared ways of working, behind disclosures. Omitted when empty. */
export function WorkingPractices() {
  if (workingPractices.length === 0) return null;
  return (
    <section className={styles.section} aria-labelledby="how-we-work">
      <SectionIntro id="how-we-work" title="How we work" label="Every discipline">
        <p>The same ways of working apply whichever discipline your project needs.</p>
        <DisclosureList items={workingPractices} />
      </SectionIntro>
    </section>
  );
}
