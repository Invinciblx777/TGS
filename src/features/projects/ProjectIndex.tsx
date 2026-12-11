import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageIntro } from "@/components/ui/PageIntro";
import { SiteLink } from "@/components/ui/SiteLink";
import { enquiryHref } from "@/features/navigation/site";
import { listedProjects } from "./collection";
import {
  STATUS_FILTERS,
  countByStatus,
  filterLabel,
  filterProjects,
  listHref,
  paginate,
  type ListQuery,
  type StatusFilter,
} from "./filters";
import { RememberListUrl } from "./listMemory";
import { ProjectGrid } from "./ProjectGrid";
import styles from "./ProjectIndex.module.css";

function noun(count: number) {
  return count === 1 ? "project" : "projects";
}

function describe(status: StatusFilter) {
  return status === "all" ? "" : `${filterLabel(status).toLowerCase()} `;
}

export function ProjectIndex({ query }: { query: ListQuery }) {
  const counts = countByStatus(listedProjects);
  const filtered = filterProjects(listedProjects, query.status);
  const result = paginate(filtered, query.page);
  const kind = describe(query.status);

  let summary: string;
  if (result.total === 0) summary = `No ${kind}projects to show yet.`;
  else if (result.outOfRange) summary = `Page ${result.page} of this list doesn't exist.`;
  else if (result.totalPages > 1)
    summary = `Showing ${result.first}–${result.last} of ${result.total} ${kind}${noun(result.total)}, page ${result.page} of ${result.totalPages}.`;
  else summary = `${result.total} ${kind}${noun(result.total)}.`;

  return (
    <>
      <PageIntro title="Projects" label="Our work">
        <p>
          Work TGS is building now and has completed, each set out with its scope and the
          photographs that show how it was put together.
        </p>
      </PageIntro>

      <section id="results" className={styles.results} aria-labelledby="results-title">
        <h2 id="results-title" className="visually-hidden">
          Project list
        </h2>

        <div className={`grid ${styles.toolbar}`}>
          <nav aria-label="Filter projects by status" className={styles.filters}>
            <ul>
              {STATUS_FILTERS.map((filter) => (
                <li key={filter.value}>
                  <SiteLink
                    href={listHref(filter.value)}
                    scroll={false}
                    className={styles.filter}
                    aria-current={filter.value === query.status ? "page" : undefined}
                  >
                    {filter.label}
                    <span className={styles.count}>
                      <span className="visually-hidden">, </span>
                      {counts[filter.value]}
                      <span className="visually-hidden"> {noun(counts[filter.value])}</span>
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className={styles.summary} role="status">
            {summary}
          </p>
        </div>

        {(query.ignoredStatus !== undefined || query.ignoredPage !== undefined || result.outOfRange) && (
          <div className={`grid ${styles.notices}`}>
            <div className={styles.notice}>
              {query.ignoredStatus !== undefined && (
                <p>
                  There is no “{query.ignoredStatus}” filter, so all projects are shown.
                </p>
              )}
              {query.ignoredPage !== undefined && (
                <p>“{query.ignoredPage}” isn’t a page number, so the first page is shown.</p>
              )}
              {result.outOfRange && (
                <p>
                  This list has {result.totalPages} {result.totalPages === 1 ? "page" : "pages"}.{" "}
                  <SiteLink href={listHref(query.status, result.totalPages)}>
                    Go to page {result.totalPages}
                  </SiteLink>
                </p>
              )}
            </div>
          </div>
        )}

        {result.items.length > 0 ? (
          <ProjectGrid projects={result.items} headingLevel={3} priorityFirst className={styles.list} />
        ) : (
          !result.outOfRange && (
            <div className={`grid ${styles.empty}`}>
              <div className={styles.emptyBody}>
                {listedProjects.length === 0 ? (
                  <>
                    <h3 className="text-h2">Case studies are in preparation.</h3>
                    <p>
                      TGS projects will be published here with photography and verified details
                      once each one is approved.
                    </p>
                    <ButtonLink href={enquiryHref} variant="text">
                      Discuss your project
                    </ButtonLink>
                  </>
                ) : (
                  <>
                    <h3 className="text-h2">Nothing {kind.trim()} to show right now.</h3>
                    <ButtonLink href={listHref("all")} variant="text">
                      View all projects
                    </ButtonLink>
                  </>
                )}
              </div>
            </div>
          )
        )}

        {result.totalPages > 1 && !result.outOfRange && (
          <nav aria-label="Pages" className={`grid ${styles.pagination}`}>
            <div className={styles.pages}>
              {result.page > 1 ? (
                <SiteLink href={`${listHref(query.status, result.page - 1)}#results`} rel="prev" className={styles.step}>
                  ← Previous
                </SiteLink>
              ) : (
                <span className={styles.step} aria-hidden="true" data-disabled="">
                  ← Previous
                </span>
              )}
              <ol>
                {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((n) => (
                  <li key={n}>
                    <SiteLink
                      href={`${listHref(query.status, n)}#results`}
                      className={styles.pageLink}
                      aria-current={n === result.page ? "page" : undefined}
                    >
                      <span className="visually-hidden">Page </span>
                      {n}
                    </SiteLink>
                  </li>
                ))}
              </ol>
              {result.page < result.totalPages ? (
                <SiteLink href={`${listHref(query.status, result.page + 1)}#results`} rel="next" className={styles.step}>
                  Next →
                </SiteLink>
              ) : (
                <span className={styles.step} aria-hidden="true" data-disabled="">
                  Next →
                </span>
              )}
            </div>
          </nav>
        )}
      </section>

      <RememberListUrl href={listHref(query.status, result.outOfRange ? 1 : query.page)} />
    </>
  );
}
