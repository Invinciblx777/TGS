import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { enquiryHref } from "@/features/navigation/site";
import { getFeaturedProjects } from "@/features/projects/collection";
import { ProjectGrid } from "@/features/projects/ProjectGrid";
import { DrawingSheet } from "./DrawingSheet";
import { FeaturedTabs } from "./FeaturedTabs";
import { SectionIntro } from "@/components/ui/SectionIntro";
import styles from "./FeaturedWork.module.css";

/**
 * Homepage preview of the project collection: completed and ongoing
 * projects, with a switch when both exist. When there are none, it shows
 * one short editorial note instead of stand-in projects.
 */
export function FeaturedWork() {
  const groups = [
    { status: "completed", label: "Completed", projects: getFeaturedProjects("completed") },
    { status: "ongoing", label: "Ongoing", projects: getFeaturedProjects("ongoing") },
  ].filter((group) => group.projects.length > 0);

  if (groups.length === 0) {
    return (
      <section className={styles.section} aria-labelledby="work">
        <SectionIntro id="work" title="Featured work" label="Projects">
          <p>Case studies are in preparation. Each will show the work with verified scope and photography.</p>
          <div>
            <ButtonLink href={enquiryHref} variant="text">
              Discuss a project
            </ButtonLink>
          </div>
        </SectionIntro>
        <div className={`grid ${styles.emptyArt}`}>
          <Reveal className={styles.sheet}>
            <DrawingSheet kind="elevation" number="01" />
          </Reveal>
        </div>
      </section>
    );
  }

  const panels = groups.map((group) => ({
    id: group.status,
    label: group.label,
    content: <ProjectGrid projects={group.projects} headingLevel={3} />,
  }));

  return (
    <section className={styles.section} aria-labelledby="work">
      <SectionIntro id="work" title="Featured work" label="Projects">
        <p>A selection of what TGS is building now and has handed over, each with its scope and photographs.</p>
        <div className={styles.links}>
          <ButtonLink href="/projects" variant="text">
            All projects
          </ButtonLink>
          <ButtonLink href={enquiryHref} variant="text">
            Discuss a project
          </ButtonLink>
        </div>
      </SectionIntro>

      <div className={styles.projects}>
        {panels.length > 1 ? <FeaturedTabs panels={panels} /> : panels[0].content}
      </div>
    </section>
  );
}
