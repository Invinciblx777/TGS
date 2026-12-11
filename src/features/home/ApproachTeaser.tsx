import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { getTeaserTopic } from "@/features/approach/content";
import styles from "./Teaser.module.css";

/**
 * Homepage approach teaser (feature map H6): the technology topic, or
 * delivery when technology is not published. Absent when neither is.
 */
export function ApproachTeaser() {
  const topic = getTeaserTopic();
  if (!topic) return null;
  return (
    <section className={styles.section} aria-labelledby="approach">
      <SectionIntro id="approach" title={topic.title} label="Our approach">
        <p>{topic.statement}</p>
        <div className={styles.links}>
          <ButtonLink href={`/approach#${topic.id}`} variant="text">
            More on {topic.label.toLowerCase()}
          </ButtonLink>
          <ButtonLink href="/approach" variant="text">
            How we deliver
          </ButtonLink>
        </div>
      </SectionIntro>
    </section>
  );
}
