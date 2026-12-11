"use client";

import { useEffect } from "react";

/**
 * When the page is reached with a #fragment (e.g. "Discuss a project" from
 * another page lands on /contact#enquire, or a deep link to
 * /approach#safety), move keyboard focus to that element so the next Tab
 * continues from there, not from the page top. Scrolling is left to the
 * browser, which honours each target's scroll-margin for the fixed header.
 *
 * With `id`, only that fragment is handled; without it, any fragment whose
 * element exists on the page.
 */
export function FocusHashTarget({ id }: { id?: string }) {
  useEffect(() => {
    const focusTarget = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash || (id && hash !== id)) return;
      const target = document.getElementById(hash);
      if (!target) return;
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    focusTarget();
    window.addEventListener("hashchange", focusTarget);
    return () => window.removeEventListener("hashchange", focusTarget);
  }, [id]);
  return null;
}
