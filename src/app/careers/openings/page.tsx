import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { careers, openOpenings } from "@/features/careers/content";
import { getApplicationIntake } from "@/features/careers/intake";
import { OpeningsPage } from "@/features/careers/OpeningsPage";

export const metadata: Metadata = pageMetadata({
  title: "Current openings",
  description: "Roles open for applications at TGS Construction, with what each involves and how to apply.",
  path: "/careers/openings",
});

export default async function Page() {
  if (!careers) notFound();
  await connection();
  return (
    <main id="main" tabIndex={-1}>
      <OpeningsPage careers={careers} openings={openOpenings()} intakeAvailable={getApplicationIntake() !== null} />
    </main>
  );
}
