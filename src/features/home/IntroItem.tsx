import type { CSSProperties } from "react";
import styles from "./IntroItem.module.css";

type Kind = "rise" | "fade" | "draw" | "wipeUp";

type IntroItemProps = {
  kind: Kind;
  delay: number;
  duration: number;
  className?: string;
  children?: React.ReactNode;
};

/**
 * One step of the homepage load sequence. Timings come from
 * src/styles/motion.ts; the movement itself is a CSS animation, so the
 * sequence starts with the first paint instead of waiting for JavaScript
 * to download and hydrate (on a slow phone that wait hid the hero image
 * for over a second). `data-intro` lets CSS show the final state for
 * reduced motion and without JavaScript.
 */
export function IntroItem({ kind, delay, duration, className, children }: IntroItemProps) {
  const style = { "--intro-delay": `${delay}s`, "--intro-duration": `${duration}s` } as CSSProperties;

  const animated = (
    <span
      data-intro=""
      className={[styles.item, styles[kind], kind !== "rise" && className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </span>
  );

  if (kind !== "rise") return animated;

  return <span className={[styles.mask, className].filter(Boolean).join(" ")}>{animated}</span>;
}
