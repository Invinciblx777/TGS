"use client";

import Link from "next/link";

type SiteLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /** Passed to next/link: false keeps the scroll position (filters). */
  scroll?: boolean;
  prefetch?: boolean;
};

function isPlainClick(event: React.MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/**
 * All internal links go through next/link. Links that stay in the current
 * document, with the same path and query and at most a different hash ("/" or
 * "/#work" while on "/", "/contact#enquire" while on "/contact"), are handled
 * here. next/link ignores a click to the URL that is already current, and
 * a native smooth scroll can be cancelled by UI that closes on click, such
 * as the menu. The target receives focus for keyboard and screen-reader
 * users.
 *
 * A different query ("/projects?status=completed" while on "/projects") is
 * a real navigation and is left to next/link, which keeps the query intact.
 */
export function SiteLink({ href, onClick, scroll, prefetch, ...props }: SiteLinkProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || !isPlainClick(event) || props.target === "_blank") return;

    const here = new URL(window.location.href);
    const url = new URL(href, here);
    if (url.origin !== here.origin || url.pathname !== here.pathname || url.search !== here.search) return;

    event.preventDefault();
    const id = decodeURIComponent(url.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

    window.history.pushState(window.history.state, "", url.pathname + url.search + url.hash);

    // Let UI that reacted to the click (e.g. the menu closing) commit first.
    requestAnimationFrame(() => {
      if (target) {
        target.scrollIntoView({ behavior, block: "start" });
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      } else {
        window.scrollTo({ top: 0, behavior });
        document.getElementById("main")?.focus({ preventScroll: true });
      }
    });
  };

  return <Link href={href} onClick={handleClick} scroll={scroll} prefetch={prefetch} {...props} />;
}
