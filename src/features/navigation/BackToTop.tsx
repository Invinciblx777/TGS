"use client";

/**
 * "Back to top" for the footer. Without JavaScript it is a plain link to
 * #main: the browser jumps there (smoothly unless reduced motion is set)
 * and keeps the current path and query. With JavaScript the URL is left
 * untouched, the page scrolls to the top and keyboard focus moves to the
 * start of the main content, so the next Tab continues from there.
 */
export function BackToTop({ className }: { className?: string }) {
  return (
    <a
      href="#main"
      className={className}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const main = document.getElementById("main");
        if (!main) return;
        event.preventDefault();
        main.focus({ preventScroll: true });
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
      }}
    >
      Back to top
      <span aria-hidden="true"> ↑</span>
    </a>
  );
}
