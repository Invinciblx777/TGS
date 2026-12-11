"use client";

import { useEffect, useSyncExternalStore } from "react";
import { SiteLink } from "@/components/ui/SiteLink";

const KEY = "tgs:projects-list";
const LIST_URL = /^\/projects(?:\?[A-Za-z0-9=&%_-]*)?$/;

/** Records the list URL (with its filter and page) the visitor last saw. */
export function RememberListUrl({ href }: { href: string }) {
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, href);
    } catch {
      // Storage unavailable (private mode, blocked): the link falls back to /projects.
    }
  }, [href]);
  return null;
}

function readListUrl() {
  try {
    const stored = sessionStorage.getItem(KEY);
    return stored && LIST_URL.test(stored) ? stored : "/projects";
  } catch {
    return "/projects";
  }
}

const noSubscribe = () => () => {};

/**
 * Link back to the projects list. Without JavaScript, and on a first visit,
 * it opens /projects. Otherwise it returns to the filtered page the visitor
 * came from.
 */
export function ProjectsListLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const href = useSyncExternalStore(noSubscribe, readListUrl, () => "/projects");
  return (
    <SiteLink href={href} className={className}>
      {children}
    </SiteLink>
  );
}
