import type { Metadata } from "next";
import { parseListQuery } from "@/features/projects/filters";
import { projectListMetadata } from "@/features/projects/metadata";
import { ProjectIndex } from "@/features/projects/ProjectIndex";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return projectListMetadata(parseListQuery(await searchParams));
}

export default async function ProjectsPage({ searchParams }: Props) {
  const query = parseListQuery(await searchParams);
  return (
    <main id="main" tabIndex={-1}>
      <ProjectIndex query={query} />
    </main>
  );
}
