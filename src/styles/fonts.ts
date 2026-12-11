import localFont from "next/font/local";

/**
 * Archivo (SIL OFL 1.1), self-hosted from ./fonts.
 * Swap for Suisse Intl here if a licensed webfont is supplied.
 */
export const archivo = localFont({
  src: "./fonts/Archivo-Variable-latin.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
