import Image from "next/image";
import { detailImage } from "./images";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { about, aboutSections } from "@/features/about/content";
import { SectionIntro } from "@/components/ui/SectionIntro";
import styles from "./PhilosophyIntro.module.css";

export function PhilosophyIntro() {
  // Company story links appear once /about is published (feature map H3).
  const hasHistory = about ? aboutSections(about).some((section) => section.id === "history") : false;

  return (
    <section className={styles.section} aria-labelledby="philosophy">
      <SectionIntro id="philosophy" title="Every line has a purpose." label="Philosophy">
        <p>
          A drawing is a promise. Our work is to keep it: setting out with care, building in
          the right order and checking each detail against the plan before the next one
          begins.
        </p>
        <p>
          We keep the process clear and the site in order, so the people we build for always
          know where their project stands.
        </p>
        {about && (
          <div className={styles.links}>
            <ButtonLink href="/about" variant="text">
              Our story
            </ButtonLink>
            {hasHistory && (
              <ButtonLink href="/about#history" variant="text">
                Our history
              </ButtonLink>
            )}
          </div>
        )}
      </SectionIntro>

      <div className={`grid ${styles.figureRow}`}>
        <Reveal className={styles.figure}>
          <Image
            src={detailImage.src}
            alt={detailImage.alt}
            width={detailImage.width}
            height={detailImage.height}
            sizes="(min-width: 1024px) 46vw, 100vw"
            quality={75}
            className={styles.image}
          />
        </Reveal>
      </div>
    </section>
  );
}
