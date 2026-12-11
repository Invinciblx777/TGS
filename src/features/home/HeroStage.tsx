"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { heroScroll } from "@/styles/motion";
import styles from "./Hero.module.css";

type HeroStageProps = {
  intro: React.ReactNode;
  media: React.ReactNode;
};

/**
 * Scroll behaviour measured on the reference hero:
 * - the headline block drifts down at ~0.45× scroll speed, so it lingers;
 * - the media scrolls at full speed over it, and its side insets close from
 *   one gutter to full bleed by the time it reaches the top of the viewport.
 */
export function HeroStage({ intro, media }: HeroStageProps) {
  const reduce = useReducedMotion();
  const mediaRef = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(1);
  const { scrollY } = useScroll();

  useEffect(() => {
    const measure = () => {
      const node = mediaRef.current;
      if (node) distance.set(Math.max(1, node.offsetTop));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [distance]);

  const progress = useTransform(() => Math.min(1, Math.max(0, scrollY.get() / distance.get())));
  const drift = useTransform(() => Math.min(scrollY.get(), distance.get()) * heroScroll.introDrift);

  return (
    <>
      <motion.div className={styles.intro} style={reduce ? undefined : { y: drift }}>
        {intro}
      </motion.div>
      <motion.div
        ref={mediaRef}
        className={styles.media}
        style={reduce ? undefined : ({ "--reveal": progress } as Record<string, unknown>)}
      >
        {media}
      </motion.div>
    </>
  );
}
