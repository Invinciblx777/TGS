import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FocusHashTarget } from "@/components/ui/FocusHashTarget";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { SiteLink } from "@/components/ui/SiteLink";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { EnquiryCta } from "@/features/contact/EnquiryCta";
import { careersSections } from "./content";
import { StoriesCarousel } from "./StoriesCarousel";
import type { Benefit, CareersContent } from "./types";
import styles from "./Careers.module.css";

type CareersPageProps = {
  careers: CareersContent;
  openCount: number;
  /** Online applications are configured; the talent-community link shows only then. */
  intakeAvailable: boolean;
};

const plural = (count: number) => (count === 1 ? "1 open role" : `${count} open roles`);

/**
 * Careers landing (C1–C6). The applicant's main task, finding an opening,
 * comes first: "View openings" sits in the opening block, above the fold on
 * a phone. Sections follow only when approved content exists, and the
 * contents list and menu are built from the same list.
 */
export function CareersPage({ careers, openCount, intakeAvailable }: CareersPageProps) {
  const sections = careersSections(careers);
  const has = (id: string) => sections.some((section) => section.id === id);
  const { pathways, technicians, benefits, learning, culture, people } = careers;
  const [lead, ...moreIntro] = careers.intro;

  return (
    <>
      <PageIntro title={careers.title} label="Careers">
        <p>{lead}</p>
        <div className={styles.introActions}>
          <ButtonLink href="/careers/openings">View openings</ButtonLink>
          <p className={styles.openCount}>{openCount === 0 ? "No openings at the moment" : plural(openCount)}</p>
        </div>
        {careers.applications.talentCommunity && intakeAvailable && (
          <p className={styles.talent}>
            No role that fits yet?{" "}
            <SiteLink href="/careers/apply" className={styles.inlineLink}>
              Join our talent community
            </SiteLink>
            .
          </p>
        )}
        {moreIntro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <SectionIndex label="On this page" items={sections} className={styles.index} />
      </PageIntro>

      {careers.image && (
        <div className={`grid ${styles.heroRow}`}>
          <figure className={styles.hero}>
            <Image
              src={careers.image.src}
              alt={careers.image.alt}
              fill
              sizes="(min-width: 768px) calc(100vw - 8rem), 100vw"
              quality={80}
              placeholder="blur"
              style={{ objectPosition: careers.image.focus ?? "50% 50%" }}
            />
          </figure>
        </div>
      )}

      {pathways && has("pathways") && (
        <section className={styles.section} aria-labelledby="pathways">
          <SectionIntro id="pathways" title={pathways.title} label="Pathways">
            {pathways.intro && <p>{pathways.intro}</p>}
          </SectionIntro>
          <ol className={`grid ${styles.rows}`}>
            {pathways.items.map((pathway, index) => {
              const external = pathway.href.startsWith("https://");
              return (
                <li key={pathway.title} className={styles.rowItem}>
                  <SiteLink
                    href={pathway.href}
                    className={styles.pathway}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className={styles.rowNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className={`text-h3 ${styles.rowName}`}>{pathway.title}</h3>
                    <span className={styles.rowText}>
                      <span>{pathway.description}</span>
                      <span className={styles.pathwayAction}>
                        {pathway.action}
                        {external && <span className="visually-hidden"> (opens in a new tab)</span>}
                        <span aria-hidden="true">{external ? " ↗" : " →"}</span>
                      </span>
                    </span>
                  </SiteLink>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {technicians && (
        <section className={styles.section} aria-labelledby="technicians">
          <SectionIntro id="technicians" title={technicians.title} label="Technicians and trades">
            {technicians.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {technicians.roles && technicians.roles.length > 0 && (
              <ul className={styles.roleList}>
                {technicians.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            )}
          </SectionIntro>
          {technicians.image && (
            <div className={`grid ${styles.imageRow}`}>
              <figure className={styles.single}>
                <Image
                  src={technicians.image.src}
                  alt={technicians.image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  quality={75}
                  placeholder="blur"
                  style={{ objectPosition: technicians.image.focus ?? "50% 50%" }}
                />
              </figure>
            </div>
          )}
        </section>
      )}

      {benefits && has("benefits") && (
        <section className={styles.section} aria-labelledby="benefits">
          <SectionIntro id="benefits" title={benefits.title} label="Benefits">
            {benefits.intro && <p>{benefits.intro}</p>}
          </SectionIntro>
          <BenefitRows items={benefits.items} />
        </section>
      )}

      {learning && (
        <section className={styles.section} aria-labelledby="learning">
          <SectionIntro id="learning" title={learning.title} label="Learning and development">
            {learning.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </SectionIntro>
          {learning.items && learning.items.length > 0 && <BenefitRows items={learning.items} />}
        </section>
      )}

      {culture && has("culture") && (
        <section className={styles.section} aria-labelledby="culture">
          <SectionIntro id="culture" title={culture.title} label="Culture">
            {culture.intro && <p>{culture.intro}</p>}
          </SectionIntro>
          {culture.images && culture.images.length > 0 && (
            <ul className={`grid ${styles.photos}`}>
              {culture.images.map((image) => (
                <li key={image.src.src}>
                  <Reveal>
                    <figure>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        sizes="(min-width: 768px) 30vw, 100vw"
                        quality={75}
                        placeholder="blur"
                        className={styles.photo}
                        style={{ objectPosition: image.focus ?? "50% 50%" }}
                      />
                      {image.caption && <figcaption className={styles.photoCaption}>{image.caption}</figcaption>}
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
          {culture.video && (
            <div className={`grid ${styles.videoRow}`}>
              <VideoFacade video={culture.video} className={styles.video} />
            </div>
          )}
        </section>
      )}

      {people && has("people") && (
        <section className={styles.section} aria-labelledby="people">
          <SectionIntro id="people" title={people.title} label="Our people">
            {people.intro && <p>{people.intro}</p>}
          </SectionIntro>
          <StoriesCarousel stories={people.stories} id="people" />
        </section>
      )}

      <div className={styles.ctaGap} />
      <EnquiryCta
        id="careers-cta"
        title="Find your place at TGS."
        body={openCount === 0 ? "There are no openings right now. See how we post new roles and how to stay in touch." : `We have ${plural(openCount)} at the moment.`}
        action="View openings"
        href="/careers/openings"
      />
      <FocusHashTarget />
    </>
  );
}

function BenefitRows({ items }: { items: readonly Benefit[] }) {
  return (
    <ul className={`grid ${styles.rows}`}>
      {items.map((item) => (
        <li key={item.name} className={`${styles.rowItem} ${styles.benefit}`}>
          <h3 className={`text-h3 ${styles.rowName}`}>{item.name}</h3>
          <p className={styles.rowText}>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
