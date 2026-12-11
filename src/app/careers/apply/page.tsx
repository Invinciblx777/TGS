import type { Metadata } from "next";
import { pageMetadata } from "@/features/seo/metadata";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { GENERAL_ROLE } from "@/features/careers/application-rules";
import { ApplyPage } from "@/features/careers/ApplyPage";
import { careers, getPublishedOpening, isOpen, openOpenings } from "@/features/careers/content";
import { getApplicationIntake } from "@/features/careers/intake";

type Props = { searchParams: Promise<{ role?: string | string[] }> };

/** The form is not a search destination: noindex, no canonical. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const requested = (await searchParams).role;
  const opening = typeof requested === "string" ? getPublishedOpening(requested) : undefined;
  return pageMetadata({
    title: opening ? `Apply for ${opening.title}` : "Apply",
    description: "Apply for a role at TGS Construction.",
    path: "/careers/apply",
    noindex: true,
    canonical: false,
  });
}

export default async function Page({ searchParams }: Props) {
  if (!careers) notFound();
  await connection();
  const requested = (await searchParams).role;
  const opening = typeof requested === "string" ? getPublishedOpening(requested) : undefined;
  const intake = getApplicationIntake();

  const roles = openOpenings().map((open) => ({ value: open.slug, label: open.title }));
  if (careers.applications.talentCommunity) roles.push({ value: GENERAL_ROLE, label: "General application" });

  return (
    <main id="main" tabIndex={-1}>
      <ApplyPage
        opening={opening}
        openingClosed={opening ? !isOpen(opening) : false}
        roles={roles}
        intakeAvailable={intake !== null}
        privacy={careers.applications.privacy}
        spamWidget={intake?.spam.widget}
        submissionId={crypto.randomUUID()}
      />
    </main>
  );
}
