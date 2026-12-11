import Image from "next/image";
import styles from "./Logo.module.css";

/** Trimmed display copies of the supplied logo (originals stay in the repo root). */
const SOURCES = {
  light: "/brand/tgs-logo-light.png", // on paper #FFFFFF
  dark: "/brand/tgs-logo-dark.png", // on ink #111111
} as const;

const INTRINSIC = { width: 570, height: 353 };

type LogoProps = {
  /** light = for paper surfaces, dark = for ink surfaces. */
  variant?: keyof typeof SOURCES;
  /** Rendered width in CSS px; drives `sizes`. */
  width: number;
  /** Add the logo's own solid surface when it may sit over photography. */
  tile?: boolean;
  className?: string;
  priority?: boolean;
  /**
   * "low" for the header logos: still loaded at once, but not preloaded
   * ahead of the page's main photograph (React preloads eager images).
   */
  fetchPriority?: "high" | "low" | "auto";
};

export function Logo({
  variant = "light",
  width,
  tile = false,
  className,
  priority = false,
  fetchPriority,
}: LogoProps) {
  const height = Math.round((width * INTRINSIC.height) / INTRINSIC.width);
  const classes = [styles.logo, tile && styles.tile, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} style={{ width }}>
      <Image
        src={SOURCES[variant]}
        alt="TGS Construction"
        width={width}
        height={height}
        sizes={`${width}px`}
        quality={80}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={fetchPriority}
        className={styles.image}
      />
    </span>
  );
}
