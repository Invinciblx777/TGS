import Image from "next/image";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DotLabel } from "@/components/ui/DotLabel";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryCta } from "@/features/contact/EnquiryCta";
import { getAdjacentProjects, statusLabel } from "./collection";
import { ProjectsListLink } from "./listMemory";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectPager } from "./ProjectPager";
import type { Project } from "./types";
import styles from "./ProjectDetail.module.css";

/**
 * Case study. Reading order at every width: breadcrumb, title, status,
 * lead photograph, statement, facts, story and scope, gallery, enquiry,
 * previous/next.
 */
export function ProjectDetail({ project }: { project: Project }) {
  const { previous, next } = getAdjacentProjects(project.slug);
  const facts = [{ label: "Status", value: statusLabel(project) }, ...project.facts];

  return (
    <article className={styles.article} aria-labelledby="project-title">
      <header className={`grid ${styles.head}`}>
        <Breadcrumb
          className={styles.crumbs}
          trail={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects", link: <ProjectsListLink>Projects</ProjectsListLink> }]}
          current={project.title}
        />
        <h1 id="project-title" className={`text-h2 ${styles.title}`}>
          {project.title}
        </h1>
        <p className={styles.status}>{statusLabel(project)}</p>
      </header>

      <figure className={styles.hero}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="100vw"
          quality={80}
          placeholder="blur"
          preload
          fetchPriority="high"
          style={{ objectPosition: project.cover.focus ?? "50% 50%" }}
        />
      </figure>

      <section className={`grid ${styles.overview}`} aria-labelledby="overview-title">
        <h2 id="overview-title" className="visually-hidden">
          Overview
        </h2>
        <Reveal className={styles.statement}>
          <p className="text-h2">{project.summary}</p>
        </Reveal>
        <div className={styles.rule} aria-hidden="true" />

        <div className={styles.facts}>
          <DotLabel>Project details</DotLabel>
          <dl>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.story}>
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {project.scope.length > 0 && (
            <>
              <h3 className={styles.scopeTitle}>Scope</h3>
              <ul className={styles.scope}>
                {project.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {project.gallery.length > 0 && (
        <ProjectGallery images={project.gallery} projectTitle={project.title} />
      )}

      <EnquiryCta id="project-cta" />

      {previous && next && <ProjectPager previous={previous} next={next} />}
    </article>
  );
}
