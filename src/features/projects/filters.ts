import type { Project, ProjectStatus } from "./types";

export type StatusFilter = "all" | ProjectStatus;

export const STATUS_FILTERS: readonly { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
  { value: "upcoming", label: "Upcoming" },
];

/** One lead photograph and one pair per group; two groups per page. */
export const PAGE_SIZE = 6;

type SearchParams = Record<string, string | string[] | undefined>;

export type ListQuery = {
  status: StatusFilter;
  page: number;
  /** Raw values that could not be used, for an on-page explanation. */
  ignoredStatus?: string;
  ignoredPage?: string;
};

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * Reads ?status= and ?page=. Unknown statuses fall back to All and invalid
 * page numbers to page 1; both are reported so the page can say so.
 */
export function parseListQuery(params: SearchParams): ListQuery {
  const rawStatus = single(params.status);
  const rawPage = single(params.page);
  const query: ListQuery = { status: "all", page: 1 };

  if (rawStatus !== undefined) {
    const normalised = rawStatus.trim().toLowerCase();
    const match = STATUS_FILTERS.find((f) => f.value === normalised);
    if (match) query.status = match.value;
    else query.ignoredStatus = rawStatus;
  }

  if (rawPage !== undefined) {
    const page = /^\d{1,4}$/.test(rawPage.trim()) ? Number(rawPage) : NaN;
    if (Number.isInteger(page) && page >= 1) query.page = page;
    else query.ignoredPage = rawPage;
  }

  return query;
}

export function filterProjects(projects: readonly Project[], status: StatusFilter) {
  return status === "all" ? projects : projects.filter((p) => p.status === status);
}

export function countByStatus(projects: readonly Project[]): Record<StatusFilter, number> {
  const counts: Record<StatusFilter, number> = { all: projects.length, ongoing: 0, completed: 0, upcoming: 0 };
  for (const p of projects) counts[p.status] += 1;
  return counts;
}

export function paginate<T>(items: readonly T[], page: number, pageSize = PAGE_SIZE) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const outOfRange = page > totalPages;
  const start = (page - 1) * pageSize;
  return {
    items: outOfRange ? [] : items.slice(start, start + pageSize),
    total,
    totalPages,
    page,
    outOfRange,
    first: total ? start + 1 : 0,
    last: Math.min(start + pageSize, total),
  };
}

/** Canonical, shareable URL for a list view. /projects means All, page 1. */
export function listHref(status: StatusFilter, page = 1) {
  const params = new URLSearchParams();
  if (status !== "all") params.set("status", status);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/projects?${query}` : "/projects";
}

export function filterLabel(status: StatusFilter) {
  return STATUS_FILTERS.find((f) => f.value === status)?.label ?? "All";
}
