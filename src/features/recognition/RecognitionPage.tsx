import { FocusHashTarget } from "@/components/ui/FocusHashTarget";
import { PageIntro } from "@/components/ui/PageIntro";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SiteLink } from "@/components/ui/SiteLink";
import { EnquiryCta } from "@/features/contact/EnquiryCta";
import { CertificateGallery } from "./CertificateGallery";
import { KIND_LABEL, recognitionYears, relatedProject } from "./content";
import type { RecognitionContent, RecognitionEntry } from "./types";
import styles from "./RecognitionPage.module.css";

/**
 * Editorial list of awards, certifications and coverage, grouped by year
 * (newest first), after the reference's awards list: rule-separated rows,
 * title left and kind right. An entry can carry a certificate gallery, a
 * press link, a related project, or text alone.
 */
export function RecognitionPage({ content }: { content: RecognitionContent }) {
  const years = recognitionYears(content.entries);

  return (
    <>
      <PageIntro title={content.title} label="Recognition">
        {content.intro && <p>{content.intro}</p>}
        <SectionIndex label="Years" items={years.map(({ id, year }) => ({ id, label: String(year) }))} />
      </PageIntro>

      {years.map(({ year, id, entries }) => (
        <section key={id} className={`grid ${styles.year}`} aria-labelledby={id}>
          <h2 id={id} className={`text-h2 ${styles.yearTitle}`}>
            <time dateTime={String(year)}>{year}</time>
          </h2>
          <ol className={styles.entries}>
            {entries.map((entry) => (
              <Entry key={entry.id} entry={entry} />
            ))}
          </ol>
        </section>
      ))}

      <div className={styles.ctaGap} />
      <EnquiryCta id="recognition-cta" title="Build with a recognised team." />
      <FocusHashTarget />
    </>
  );
}

function Entry({ entry }: { entry: RecognitionEntry }) {
  const project = relatedProject(entry);
  const titleId = `${entry.id}-title`;

  return (
    <li id={entry.id} className={styles.entry}>
      <div className={styles.head}>
        <h3 id={titleId} className={styles.title}>
          {entry.title}
        </h3>
        <p className={styles.kind}>{KIND_LABEL[entry.kind]}</p>
      </div>
      <p className={styles.source}>
        {entry.source}
        {entry.category && <> · {entry.category}</>}
      </p>
      {entry.description && <p className={styles.description}>{entry.description}</p>}
      {entry.gallery && entry.gallery.length > 0 && <CertificateGallery images={entry.gallery} title={entry.title} />}
      {(project || entry.link) && (
        <ul className={styles.actions}>
          {project && (
            <li>
              <SiteLink href={`/projects/${project.slug}`} className={styles.action}>
                <span className={styles.actionLabel}>Project</span> {project.title}
                <span aria-hidden="true"> →</span>
              </SiteLink>
            </li>
          )}
          {entry.link && (
            <li>
              <a href={entry.link.href} className={styles.action} target="_blank" rel="noopener noreferrer">
                {entry.link.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
                <span aria-hidden="true"> ↗</span>
              </a>
            </li>
          )}
        </ul>
      )}
    </li>
  );
}
