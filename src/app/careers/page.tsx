import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { careers, openOpenings } from "@/features/careers/content";
import { CareersPage } from "@/features/careers/CareersPage";
import { getApplicationIntake } from "@/features/careers/intake";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description: careers?.intro[0] ?? "Careers at TGS Construction.",
  path: "/careers",
});

/** Without approved careers content: 404, and no menu link. */
export default async function Page() {
  if (!careers) notFound();
  // Openings close at a set time and intake is configured on the server, so this renders per request.
  await connection();
  return (
    <main id="main" tabIndex={-1}>
      <CareersPage careers={careers} openCount={openOpenings().length} intakeAvailable={getApplicationIntake() !== null} />
    </main>
  );
}
