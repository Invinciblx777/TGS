import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "./types";
import styles from "./ProjectGrid.module.css";

type ProjectGridProps = {
  projects: readonly Project[];
  headingLevel: 2 | 3;
  /** Give the first photograph high fetch priority (top of the page). */
  priorityFirst?: boolean;
  className?: string;
};

type Position = "lead" | "left" | "right";

/**
 * Repeating one-plus-two composition: a lead photograph across the grid,
 * then a pair of smaller projects with the right one set lower (staggered).
 * Phones stack every card at full width.
 */
export function ProjectGrid({ projects, headingLevel, priorityFirst = false, className }: ProjectGridProps) {
  return (
    <ul className={["grid", styles.grid, className].filter(Boolean).join(" ")}>
      {projects.map((project, index) => {
        const position: Position = (["lead", "left", "right"] as const)[index % 3];
        return (
          <li key={project.slug} className={styles.item} data-position={position}>
            <Reveal>
              <ProjectCard
                project={project}
                variant={position === "lead" ? "lead" : "pair"}
                headingLevel={headingLevel}
                priority={priorityFirst && index === 0}
              />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
