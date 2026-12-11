import Image from "next/image";
import { SiteLink } from "@/components/ui/SiteLink";
import { isPublished, statusLabel } from "./collection";
import type { Project } from "./types";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  /** lead = full-width photograph; pair = one of two smaller projects. */
  variant: "lead" | "pair";
  headingLevel: 2 | 3;
  /** Load eagerly at high priority (first card above the fold). */
  priority?: boolean;
};

const SIZES = {
  lead: "(min-width: 768px) calc(100vw - 8rem), 100vw",
  pair: "(min-width: 768px) 50vw, 100vw",
};

/**
 * Photograph first, then the title and status directly beneath it at every
 * width. Published projects link to their case study; listed ones do not.
 */
export function ProjectCard({ project, variant, headingLevel, priority = false }: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const linked = isPublished(project);

  const content = (
    <>
      <div className={styles.media}>
        <Image
          src={project.cover.src}
          alt=""
          fill
          sizes={SIZES[variant]}
          quality={75}
          placeholder="blur"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          style={{ objectPosition: project.cover.focus ?? "50% 50%" }}
        />
      </div>
      <div className={styles.caption}>
        <Heading className={styles.title}>{project.title}</Heading>
        <p className={styles.status}>{statusLabel(project)}</p>
      </div>
      {!linked && <p className={styles.note}>Case study to follow</p>}
    </>
  );

  return (
    <article className={styles.card} data-variant={variant} data-linked={linked || undefined}>
      {linked ? (
        <SiteLink href={`/projects/${project.slug}`} className={styles.link}>
          {content}
        </SiteLink>
      ) : (
        <div className={styles.link}>{content}</div>
      )}
    </article>
  );
}
