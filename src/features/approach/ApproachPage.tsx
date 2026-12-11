import Image from "next/image";
import { DisclosureList } from "@/components/ui/Disclosure";
import { FocusHashTarget } from "@/components/ui/FocusHashTarget";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { EnquiryCta } from "@/features/contact/EnquiryCta";
import { approachTopics } from "./content";
import type { ApproachContent } from "./types";
import styles from "./ApproachPage.module.css";

/**
 * A guide to how TGS delivers. Each published topic is a section whose h2
 * carries the topic's fixed id (/approach#quality…). The contents list is
 * built from the same topics, so every entry lands on a rendered heading.
 * Supporting detail sits in native disclosures.
 */
export function ApproachPage({ approach }: { approach: ApproachContent }) {
  const contents = approachTopics.map((topic) => ({ id: topic.id, label: topic.label }));

  return (
    <>
      <PageIntro title={approach.title} label="Approach">
        {approach.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <SectionIndex label="Topics" items={contents} numbered className={styles.index} />
      </PageIntro>

      {approachTopics.map((topic, index) => (
        <section key={topic.id} className={styles.topic} aria-labelledby={topic.id}>
          <SectionIntro id={topic.id} title={topic.title} label={`Topic ${String(index + 1).padStart(2, "0")}`}>
            <p className={`text-h3 ${styles.statement}`}>{topic.statement}</p>
            {topic.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {topic.details && topic.details.length > 0 && <DisclosureList items={topic.details} />}
          </SectionIntro>
          {topic.image && (
            <div className={`grid ${styles.figureRow}`}>
              <Reveal className={styles.figure}>
                <Image
                  src={topic.image.src}
                  alt={topic.image.alt}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  quality={75}
                  placeholder="blur"
                  className={styles.image}
                  style={{ objectPosition: topic.image.focus ?? "50% 50%" }}
                />
              </Reveal>
            </div>
          )}
        </section>
      ))}

      <div className={styles.ctaGap} />
      <EnquiryCta id="approach-cta" title="See how this applies to your project." />
      <FocusHashTarget />
    </>
  );
}
