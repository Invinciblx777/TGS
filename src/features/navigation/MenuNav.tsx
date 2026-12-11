"use client";

import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SiteLink } from "@/components/ui/SiteLink";
import { ease } from "@/styles/motion";
import type { NavItem } from "./site";
import styles from "./MenuNav.module.css";

type MenuNavProps = {
  items: readonly NavItem[];
  action: NavItem;
  contact: { email: string | null; phone: string | null };
  /** Server-rendered logo tiles for the compact (mobile/tablet) bar. */
  logoLight: React.ReactNode;
  logoDark: React.ReactNode;
};

const SCROLLED_AT = 80;

const listVariants = {
  open: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
  closed: {},
};

const rowVariants = {
  closed: { opacity: 0, y: 28, transition: { duration: 0.2 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.outExpo } },
};

const ruleVariants = {
  closed: { scaleX: 0, transition: { duration: 0.2 } },
  open: { scaleX: 1, transition: { duration: 1, ease: ease.outExpo } },
};

/** Links and group toggles that are currently shown (collapsed groups are hidden). */
function shownControls(list: HTMLElement) {
  return Array.from(list.querySelectorAll<HTMLElement>("a, button")).filter(
    (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden",
  );
}

function inSection(href: string, pathname: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Exact page: "page". A page inside the section (a case study): "true". */
function currentState(href: string, pathname: string) {
  if (href === pathname) return "page" as const;
  if (href !== "/" && !href.includes("#") && pathname.startsWith(`${href}/`)) return "true" as const;
  return undefined;
}

export function MenuNav({ items, action, contact, logoLight, logoDark }: MenuNavProps) {
  const [open, setOpen] = useState(false);
  /** href of the group whose links are expanded on phones (one at a time). */
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SCROLLED_AT));

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // While open: move focus into the menu, close on Escape, outside press or focus leaving.
  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;

    const frame = requestAnimationFrame(() => {
      listRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (root && !root.contains(event.target as Node)) close(false);
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (root && next && !root.contains(next)) close(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    root?.addEventListener("focusout", onFocusOut);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      root?.removeEventListener("focusout", onFocusOut);
    };
  }, [open, close]);

  const toggle = () => {
    if (!open) {
      // Reopen with the current section's group expanded.
      setExpanded(items.find((item) => item.children && inSection(item.href, pathname))?.href ?? null);
    }
    setOpen(!open);
  };

  // Arrow keys move between shown links and group toggles (Tab order is unchanged).
  const onListKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const links = shownControls(event.currentTarget);
    const index = links.indexOf(document.activeElement as HTMLElement);
    const last = links.length - 1;
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? last
          : event.key === "ArrowDown"
            ? index >= last ? 0 : index + 1
            : index <= 0 ? last : index - 1;
    event.preventDefault();
    links[next]?.focus();
  };

  const hasContact = Boolean(contact.email || contact.phone);
  const grouped = items.some((item) => item.children);

  return (
    <nav
      ref={rootRef}
      aria-label="Main"
      className={styles.nav}
      data-open={open || undefined}
      data-scrolled={scrolled || undefined}
      data-grouped={grouped || undefined}
    >
      <div className={styles.box}>
        <div className={styles.bar}>
          <SiteLink
            href="/"
            className={styles.compactLogo}
            onClick={() => setOpen(false)}
          >
            <span className={styles.logoLight}>{logoLight}</span>
            <span className={styles.logoDark}>{logoDark}</span>
          </SiteLink>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            <span className={styles.toggleLabel}>Menu</span>
            <span className={styles.lines} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        {/*
          Panel height uses CSS grid rows (0fr → 1fr), as on the reference.
          Animating height:auto in Motion measures layout and restores
          window.scrollY, which cancels the smooth scroll of in-page links.
          `inert` removes the closed panel from the tab order and a11y tree.
        */}
        <div id={panelId} className={styles.panelSlot} inert={!open}>
          <div className={styles.panel}>
            <motion.ul
              ref={listRef}
              className={styles.list}
              variants={listVariants}
              initial={false}
              animate={open ? "open" : "closed"}
              onKeyDown={onListKeyDown}
            >
              {items.map((item, index) => {
                const current = currentState(item.href, pathname);
                const childrenId = `${panelId}-group-${index}`;
                const isExpanded = expanded === item.href;
                return (
                  <motion.li
                    key={item.href}
                    className={styles.row}
                    data-group={item.children ? "" : undefined}
                    variants={rowVariants}
                  >
                    <div className={styles.rowHead}>
                      <SiteLink
                        href={item.href}
                        className={styles.link}
                        aria-current={current}
                        onClick={() => setOpen(false)}
                      >
                        {current && <span className={styles.current} aria-hidden="true" />}
                        {item.label}
                      </SiteLink>
                      {item.children && (
                        <button
                          type="button"
                          className={styles.expander}
                          aria-expanded={isExpanded}
                          aria-controls={childrenId}
                          onClick={() => setExpanded(isExpanded ? null : item.href)}
                        >
                          <span className="visually-hidden">{item.label} pages</span>
                          <span className={styles.expanderIcon} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    {item.children && (
                      <div id={childrenId} className={styles.childrenSlot} data-expanded={isExpanded || undefined}>
                        <ul className={styles.children}>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <SiteLink
                                href={child.href}
                                className={styles.childLink}
                                aria-current={child.href === pathname ? "page" : undefined}
                                onClick={() => setOpen(false)}
                              >
                                {child.label}
                              </SiteLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <motion.span className={styles.rule} variants={ruleVariants} aria-hidden="true" />
                  </motion.li>
                );
              })}
            </motion.ul>

            <motion.div
              className={styles.panelFooter}
              initial={false}
              animate={
                open
                  ? { opacity: 1, transition: { delay: 0.35, duration: 0.6 } }
                  : { opacity: 0, transition: { duration: 0.2 } }
              }
            >
              {hasContact && (
                <ul className={styles.contact}>
                  {contact.phone && (
                    <li>
                      <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone} ↗</a>
                    </li>
                  )}
                  {contact.email && (
                    <li>
                      <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
                    </li>
                  )}
                </ul>
              )}
              <ButtonLink href={action.href} onClick={() => setOpen(false)}>
                {action.label}
              </ButtonLink>
            </motion.div>
          </div>
        </div>
      </div>
    </nav>
  );
}
