import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { notFound } from "next/navigation";
import { recognition } from "@/features/recognition/content";
import { RecognitionPage } from "@/features/recognition/RecognitionPage";

export const metadata: Metadata = pageMetadata({
  title: "Recognition",
  description: recognition?.intro ?? "Awards, certifications and coverage of TGS Construction’s work.",
  path: "/recognition",
});

/** No verified, published entry: 404, and no menu link. */
export default function Page() {
  if (!recognition) notFound();
  return (
    <main id="main" tabIndex={-1}>
      <RecognitionPage content={recognition} />
    </main>
  );
}
