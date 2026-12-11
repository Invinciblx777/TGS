import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { notFound } from "next/navigation";
import { about } from "@/features/about/content";
import { AboutPage } from "@/features/about/AboutPage";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: about?.overview[0] ?? "About TGS Construction.",
  path: "/about",
});

/** Without an approved overview there is nothing useful here: 404, and no menu link. */
export default function Page() {
  if (!about) notFound();
  return (
    <main id="main" tabIndex={-1}>
      <AboutPage about={about} />
    </main>
  );
}
