import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { publishedServices } from "@/features/services/collection";
import { ServiceList } from "@/features/services/ServiceList";
import styles from "./Teaser.module.css";

/** Homepage services list beside featured work (feature map H4). Absent until a service is published. */
export function ServicesTeaser() {
  if (publishedServices.length === 0) return null;
  return (
    <section className={styles.section} aria-labelledby="services">
      <SectionIntro id="services" title="What we build" label="Services">
        <p>Each discipline has its own page: what it covers, how TGS contributes and how to start.</p>
        <ServiceList services={publishedServices} variant="compact" />
        <div>
          <ButtonLink href="/services" variant="text">
            All services
          </ButtonLink>
        </div>
      </SectionIntro>
    </section>
  );
}
