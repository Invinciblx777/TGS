import { PageIntro } from "@/components/ui/PageIntro";
import { EnquiryCta } from "@/features/contact/EnquiryCta";
import { publishedServices, servicesIntro } from "./collection";
import { ServiceList } from "./ServiceList";
import { WorkingPractices } from "./WorkingPractices";
import styles from "./ServicePage.module.css";

/** /services: the quickest route to an answer about scope. */
export function ServiceIndex() {
  return (
    <>
      <PageIntro title="Services" label="What we do">
        <p>{servicesIntro ?? "The disciplines TGS delivers. Choose one to see what it covers, how we contribute and how to start."}</p>
      </PageIntro>

      <section className={`grid ${styles.indexList}`} aria-labelledby="disciplines">
        <h2 id="disciplines" className="visually-hidden">
          Disciplines
        </h2>
        <ServiceList services={publishedServices} variant="index" headingLevel={3} className={styles.full} />
      </section>

      <WorkingPractices />

      <EnquiryCta
        id="services-cta"
        title="Not sure which discipline you need?"
        body="Describe the project and where it stands. We will tell you how TGS can help."
      />
    </>
  );
}
