import Image from "next/image";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { EnquiryCta } from "@/features/contact/EnquiryCta";
import { ProjectGrid } from "@/features/projects/ProjectGrid";
import { getOtherServices, getRelatedProjects } from "./collection";
import { ServiceList } from "./ServiceList";
import type { Service } from "./types";
import { WorkingPractices } from "./WorkingPractices";
import styles from "./ServicePage.module.css";

/**
 * Service page. Reading order at every width: breadcrumb, title and
 * summary, photograph, statement, what it covers, how TGS contributes, how
 * we work, related project (when approved), enquiry, other services.
 */
export function ServiceDetail({ service }: { service: Service }) {
  const related = getRelatedProjects(service);
  const others = getOtherServices(service.slug);

  return (
    <article aria-labelledby="service-title">
      <PageIntro
        titleId="service-title"
        title={service.title}
        label="Service"
        eyebrow={
          <Breadcrumb
            trail={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]}
            current={service.title}
          />
        }
      >
        <p>{service.summary}</p>
      </PageIntro>

      {service.image && (
        <div className={`grid ${styles.heroRow}`}>
          <figure className={styles.hero}>
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              sizes="(min-width: 768px) calc(100vw - 8rem), 100vw"
              quality={80}
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              style={{ objectPosition: service.image.focus ?? "50% 50%" }}
            />
          </figure>
        </div>
      )}

      <div className={`grid ${styles.statementRow}`}>
        <Reveal className={styles.statement}>
          <p className="text-h2">{service.statement}</p>
        </Reveal>
      </div>

      {service.areas.length > 0 && (
        <section className={styles.section} aria-labelledby="scope">
          <SectionIntro id="scope" title="What the work covers" label="Scope">
            <ul className={styles.areas}>
              {service.areas.map((area) => (
                <li key={area.title}>
                  <h3 className={styles.areaTitle}>{area.title}</h3>
                  {area.description && <p>{area.description}</p>}
                  {area.items && area.items.length > 0 && (
                    <ul className={styles.areaItems}>
                      {area.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </SectionIntro>
        </section>
      )}

      {service.contribution.length > 0 && (
        <section className={styles.section} aria-labelledby="role">
          <SectionIntro id="role" title="How TGS contributes" label="Our role">
            {service.contribution.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </SectionIntro>
          {service.detailImage && (
            <div className={`grid ${styles.figureRow}`}>
              <Reveal className={styles.figure}>
                <Image
                  src={service.detailImage.src}
                  alt={service.detailImage.alt}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  quality={75}
                  placeholder="blur"
                  className={styles.figureImage}
                  style={{ objectPosition: service.detailImage.focus ?? "50% 50%" }}
                />
              </Reveal>
            </div>
          )}
        </section>
      )}

      <WorkingPractices />

      {related.length > 0 && (
        <section className={styles.section} aria-labelledby="related">
          <SectionIntro id="related" title={related.length > 1 ? "Related projects" : "Related project"} label="Projects">
            <p>Work where TGS delivered this discipline.</p>
          </SectionIntro>
          <ProjectGrid projects={related} headingLevel={3} className={styles.related} />
        </section>
      )}

      <EnquiryCta
        id="service-cta"
        title={service.enquiryPrompt ?? "Planning something similar?"}
        body="Tell us what the project involves and where it stands. We will come back with clear next steps."
      />

      {others.length > 0 && (
        <nav className={`grid ${styles.others}`} aria-labelledby="other-services">
          <h2 id="other-services" className={styles.othersTitle}>
            Other services
          </h2>
          <ServiceList services={others} variant="compact" className={styles.othersList} />
        </nav>
      )}
    </article>
  );
}
