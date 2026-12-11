import type { Metadata } from "next";
import { ApproachTeaser } from "@/features/home/ApproachTeaser";
import { FeaturedWork } from "@/features/home/FeaturedWork";
import { Hero } from "@/features/home/Hero";
import { IntroLoader } from "@/features/home/IntroLoader";
import { PhilosophyGallery } from "@/features/home/PhilosophyGallery";
import { PhilosophyIntro } from "@/features/home/PhilosophyIntro";
import { ServicesTeaser } from "@/features/home/ServicesTeaser";
import { JsonLd } from "@/features/seo/JsonLd";
import { pageMetadata } from "@/features/seo/metadata";
import { SITE_DESCRIPTION, SITE_NAME } from "@/features/seo/origin";
import { organizationData } from "@/features/seo/structured-data";

export const metadata: Metadata = pageMetadata({ title: SITE_NAME, absoluteTitle: true, description: SITE_DESCRIPTION, path: "/" });

export default function HomePage() {
  return (
    <>
      <IntroLoader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <PhilosophyGallery />
        <PhilosophyIntro />
        <FeaturedWork />
        <ServicesTeaser />
        <ApproachTeaser />
      </main>
      <JsonLd data={organizationData()} />
    </>
  );
}
