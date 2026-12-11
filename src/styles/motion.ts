/**
 * Shared motion values for Motion for React.
 * Keep in step with src/styles/motion.css.
 */
export const ease = {
  outExpo: [0.19, 1, 0.22, 1],
  standard: [0.4, 0, 0.2, 1],
  inOut: [0.76, 0, 0.24, 1],
} as const;

/**
 * Homepage load sequence (seconds from first paint; played by CSS animations
 * in IntroLoader and IntroItem, and by the header in SiteHeader.module.css).
 * Observed on the reference at 5 fps: brand loader with mark (~0.6s),
 * panel retracts upward while the headline rises (~0.8s), then header,
 * intro copy and media follow. Timings below are an approximation.
 */
export const intro = {
  loaderMark: { delay: 0.1, duration: 0.7 },
  loaderOut: { delay: 0.65, duration: 0.9 },
  headline: { delay: 0.8, duration: 1.1 },
  rules: { delay: 1.15, duration: 1.2 },
  copy: { delay: 1.35, duration: 0.9, stagger: 0.08 },
  media: { delay: 1.4, duration: 1.2 },
} as const;

/** Scroll ratios measured on the reference hero (headline/meta drift vs scroll). */
export const heroScroll = {
  introDrift: 0.45,
} as const;
