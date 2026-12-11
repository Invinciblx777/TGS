import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { notFound } from "next/navigation";
import { approach } from "@/features/approach/content";
import { ApproachPage } from "@/features/approach/ApproachPage";

export const metadata: Metadata = pageMetadata({
  title: "Approach",
  description: approach?.intro[0] ?? "How TGS Construction plans, builds and hands over.",
  path: "/approach",
});

/** Without a published topic there is nothing useful here: 404, and no menu link. */
export default function Page() {
  if (!approach) notFound();
  return (
    <main id="main" tabIndex={-1}>
      <ApproachPage approach={approach} />
    </main>
  );
}
