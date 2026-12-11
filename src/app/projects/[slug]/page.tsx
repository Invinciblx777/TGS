import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedProject, publishedProjects } from "@/features/projects/collection";
import { projectMetadata } from "@/features/projects/metadata";
import { ProjectDetail } from "@/features/projects/ProjectDetail";

type Props = { params: Promise<{ slug: string }> };

/** Only published case studies exist; every other slug is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getPublishedProject((await params).slug);
  return project ? projectMetadata(project) : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getPublishedProject((await params).slug);
  if (!project) notFound();
  return (
    <main id="main" tabIndex={-1}>
      <ProjectDetail project={project} />
    </main>
  );
}
