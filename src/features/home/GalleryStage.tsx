"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import styles from "./PhilosophyGallery.module.css";

type GalleryStageProps = {
  topLabel: string;
  bottomLabel: string;
  leftWord: string;
  rightWord: string;
  image: React.ReactNode;
};

/**
 * Reference measurement: the frame scales linearly from 0.2 to 1 of the
 * viewport between the section entering the viewport and its end reaching
 * the bottom; the words drift outward and the labels apart as it grows.
 */
export function GalleryStage({ topLabel, bottomLabel, leftWord, rightWord, image }: GalleryStageProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  const scale = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const leftX = useTransform(scrollYProgress, [0, 1], ["0vw", "-4vw"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["0vw", "4vw"]);
  const topY = useTransform(scrollYProgress, [0, 1], ["0vh", "-3vh"]);
  const bottomY = useTransform(scrollYProgress, [0, 1], ["0vh", "3vh"]);

  const motionOn = !reduce;

  return (
    <div ref={ref} className={styles.track}>
      <div className={styles.stage}>
        <motion.p className={`${styles.label} ${styles.top}`} style={motionOn ? { y: topY } : undefined} aria-hidden="true">
          {topLabel}
        </motion.p>
        <motion.p className={`${styles.word} ${styles.left}`} style={motionOn ? { x: leftX } : undefined} aria-hidden="true">
          {leftWord}
        </motion.p>
        <motion.p className={`${styles.word} ${styles.right}`} style={motionOn ? { x: rightX } : undefined} aria-hidden="true">
          {rightWord}
        </motion.p>
        <motion.p className={`${styles.label} ${styles.bottom}`} style={motionOn ? { y: bottomY } : undefined} aria-hidden="true">
          {bottomLabel}
        </motion.p>
        <motion.div className={styles.frame} style={motionOn ? { scale } : undefined}>
          {image}
        </motion.div>
      </div>
    </div>
  );
}
