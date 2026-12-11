import Image from "next/image";
import { SiteLink } from "@/components/ui/SiteLink";
import { statusLabel } from "./collection";
import type { Project } from "./types";
import styles from "./ProjectPager.module.css";

/** Previous and next case studies, in collection order. */
export function ProjectPager({ previous, next }: { previous: Project; next: Project }) {
  return (
    <nav aria-label="More projects" className={`grid ${styles.pager}`}>
      {[
        { project: previous, label: "Previous project", rel: "prev", side: "previous" },
        { project: next, label: "Next project", rel: "next", side: "next" },
      ].map(({ project, label, rel, side }) => (
        <SiteLink key={side} href={`/projects/${project.slug}`} rel={rel} className={styles.link} data-side={side}>
          <span className={styles.media}>
            <Image
              src={project.cover.src}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              quality={75}
              placeholder="blur"
              style={{ objectPosition: project.cover.focus ?? "50% 50%" }}
            />
          </span>
          <span className={styles.label}>{label}</span>
          <span className={styles.title}>{project.title}</span>
          <span className={styles.status}>{statusLabel(project)}</span>
        </SiteLink>
      ))}
    </nav>
  );
}
