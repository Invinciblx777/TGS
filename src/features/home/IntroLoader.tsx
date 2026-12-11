import type { CSSProperties } from "react";
import { Logo } from "@/components/ui/Logo";
import { intro } from "@/styles/motion";
import styles from "./IntroLoader.module.css";

const timing = {
  "--mark-delay": `${intro.loaderMark.delay}s`,
  "--mark-duration": `${intro.loaderMark.duration}s`,
  "--out-delay": `${intro.loaderOut.delay}s`,
  "--out-duration": `${intro.loaderOut.duration}s`,
} as CSSProperties;

/**
 * Brand curtain shown on load: the dark logo is drawn in from the left like a
 * line on a drawing board, then the ink panel lifts to reveal the hero.
 * Pure CSS animation from the first paint (no wait for JavaScript). Hidden
 * by CSS for reduced motion and when JavaScript is unavailable.
 */
export function IntroLoader() {
  return (
    <div data-intro-loader="" aria-hidden="true" className={styles.loader} style={timing}>
      <div className={styles.mark}>
        <Logo variant="dark" width={240} priority />
      </div>
    </div>
  );
}
