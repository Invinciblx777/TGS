"use client";

import { motion } from "motion/react";
import { ease } from "@/styles/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /**
   * false: fade only, no rise. Use for anchor targets (section headings):
   * a browser opening /page#id scrolls to the element's transformed box,
   * so a rising heading would settle 32px too high, under the fixed header.
   */
  rise?: boolean;
};

/** Fades a block up once as it enters the viewport. */
export function Reveal({ children, className, delay = 0, rise = true }: RevealProps) {
  return (
    <motion.div
      data-intro=""
      className={className}
      initial={{ opacity: 0, y: rise ? 32 : 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, ease: ease.outExpo, delay }}
    >
      {children}
    </motion.div>
  );
}
