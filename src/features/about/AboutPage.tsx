import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DotLabel } from "@/components/ui/DotLabel";
import { FocusHashTarget } from "@/components/ui/FocusHashTarget";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { EnquiryCta } from "@/features/contact/EnquiryCta";
import { publishedServices } from "@/features/services/collection";
import { ServiceList } from "@/features/services/ServiceList";
import { aboutSections } from "./content";
import type { AboutContent } from "./types";
import styles from "./AboutPage.module.css";

/**
 * The company story. Sections appear only when they have approved content,
 * in this order: overview, what we do, mission and vision, philosophy,
 * values, community, history. The contents list is built from the same list, so every
 * entry lands on a heading.
 */
export function AboutPage({ about }: { about: AboutContent }) {
  const sections = aboutSections(about);
  const has = (id: string) => sections.some((section) => section.id === id);
  const { mission, philosophy, values, community, history } = about;

  return (
    <>
      <PageIntro title={about.title} label="About us">
        {about.overview.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <SectionIndex label="On this page" items={sections} className={styles.index} />
      </PageIntro>

      {about.image && (
        <div className={`grid ${styles.heroRow}`}>
          <figure className={styles.hero}>
            <Image
              src={about.image.src}
              alt={about.image.alt}
              fill
              sizes="(min-width: 768px) calc(100vw - 8rem), 100vw"
              quality={80}
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: about.image.focus ?? "50% 50%" }}
            />
          </figure>
        </div>
      )}

      {has("services") && (
        <section className={styles.section} aria-labelledby="services">
          <SectionIntro id="services" title="What we do" label="Services">
            {about.servicesIntro && <p>{about.servicesIntro}</p>}
            <ServiceList services={publishedServices} variant="compact" />
            <div>
              <ButtonLink href="/services" variant="text">
                All services
              </ButtonLink>
            </div>
          </SectionIntro>
        </section>
      )}

      {mission && (
        <section className={styles.section} aria-labelledby="mission">
          <SectionIntro id="mission" title={mission.vision ? "Mission and vision" : "Mission"} label="Purpose" />
          <div className={`grid ${styles.statements}`}>
            <Reveal className={styles.statementMission}>
              <h3 className={styles.statementLabel}>
                <DotLabel as="span">Mission</DotLabel>
              </h3>
              <p className="text-h3">{mission.mission}</p>
            </Reveal>
            {mission.vision && (
              <Reveal className={styles.statementVision} delay={0.08}>
                <h3 className={styles.statementLabel}>
                  <DotLabel as="span">Vision</DotLabel>
                </h3>
                <p className="text-h3">{mission.vision}</p>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {philosophy && (
        <section className={styles.section} aria-labelledby="philosophy">
          <SectionIntro id="philosophy" title={philosophy.title} label="Philosophy">
            {philosophy.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </SectionIntro>
          {philosophy.images && philosophy.images.length > 0 && (
            <ul className={`grid ${styles.triptych}`} data-count={philosophy.images.length}>
              {philosophy.images.slice(0, 3).map((image) => (
                <li key={image.src.src}>
                  <Reveal>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      sizes="(min-width: 768px) 30vw, 100vw"
                      quality={75}
                      placeholder="blur"
                      className={styles.triptychImage}
                      style={{ objectPosition: image.focus ?? "50% 50%" }}
                    />
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {values && has("values") && (
        <section className={styles.section} aria-labelledby="values">
          <SectionIntro id="values" title={values.title} label="Values">
            {values.intro && <p>{values.intro}</p>}
          </SectionIntro>
          <ol className={`grid ${styles.values}`}>
            {values.items.map((value, index) => (
              <li key={value.name} className={styles.value}>
                <span className={styles.valueNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={`text-h3 ${styles.valueName}`}>{value.name}</h3>
                <p className={styles.valueText}>{value.description}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {community && has("community") && (
        <section className={styles.section} aria-labelledby="community">
          <SectionIntro id="community" title={community.title} label="Community">
            {community.intro && <p>{community.intro}</p>}
          </SectionIntro>
          <ul className={styles.initiatives}>
            {community.initiatives.map((initiative) => (
              <li key={initiative.title} className={`grid ${styles.initiative}`}>
                <Reveal className={styles.initiativeText}>
                  <h3 className="text-h3">{initiative.title}</h3>
                  {initiative.partner && <p className={styles.partner}>With {initiative.partner}</p>}
                  <p>{initiative.description}</p>
                  {initiative.link && (
                    <p>
                      <a href={initiative.link.href} className={styles.outbound} target="_blank" rel="noopener noreferrer">
                        {initiative.link.label}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    </p>
                  )}
                </Reveal>
                {initiative.image && (
                  <figure className={styles.initiativeImage}>
                    <Image
                      src={initiative.image.src}
                      alt={initiative.image.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      quality={75}
                      placeholder="blur"
                      style={{ objectPosition: initiative.image.focus ?? "50% 50%" }}
                    />
                  </figure>
                )}
              </li>
            ))}
          </ul>
          {community.video && (
            <div className={`grid ${styles.communityVideo}`}>
              <VideoFacade video={community.video} className={styles.videoFrame} />
            </div>
          )}
        </section>
      )}

      {history && has("history") && (
        <section className={styles.section} aria-labelledby="history">
          <SectionIntro id="history" title={history.title} label="History">
            {history.intro && <p>{history.intro}</p>}
          </SectionIntro>
          {/* A list, oldest first: each year sits beside its milestone at every width. */}
          <ol className={`grid ${styles.timeline}`}>
            {history.milestones.map((milestone) => (
              <li key={`${milestone.year}-${milestone.title}`} className={styles.milestone}>
                <p className={`text-h3 ${styles.year}`}>
                  <time dateTime={milestone.year}>{milestone.year}</time>
                </p>
                <div className={styles.milestoneText}>
                  <h3 className={styles.milestoneTitle}>{milestone.title}</h3>
                  {milestone.description && <p>{milestone.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className={styles.ctaGap} />
      <EnquiryCta id="about-cta" title="Work with TGS." />
      <FocusHashTarget />
    </>
  );
}
