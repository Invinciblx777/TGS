import { getImageProps } from "next/image";
import { DotLabel } from "@/components/ui/DotLabel";
import { intro } from "@/styles/motion";
import { HeroStage } from "./HeroStage";
import { IntroItem } from "./IntroItem";
import { heroImage } from "./images";
import styles from "./Hero.module.css";

/** Portrait crop for phone-shaped viewports; the wide frame everywhere else. */
const PORTRAIT_QUERY = "(max-aspect-ratio: 2/3)";

function HeroPicture() {
  const common = { alt: heroImage.alt, sizes: "100vw", quality: 80 } as const;
  const {
    props: { srcSet: tallSrcSet },
  } = getImageProps({ ...common, ...heroImage.tall });
  const {
    props: { srcSet: wideSrcSet, ...img },
  } = getImageProps({
    ...common,
    ...heroImage.wide,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <picture>
      <source media={PORTRAIT_QUERY} srcSet={tallSrcSet} sizes="100vw" />
      <source srcSet={wideSrcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...img} className={styles.image} />
    </picture>
  );
}

export function Hero() {
  const copy = intro.copy;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroStage
        intro={
          <div className={`grid ${styles.introGrid}`}>
            <div className={styles.lede}>
              <IntroItem kind="fade" delay={copy.delay} duration={copy.duration}>
                <DotLabel as="span">
                  TGS Construction plans and builds with the precision of a drawing — every line
                  set out, checked and carried through to site.
                </DotLabel>
              </IntroItem>
            </div>

            <div className={styles.headlineFrame}>
              <h1 id="hero-title" className={styles.headline}>
                <IntroItem kind="rise" {...intro.headline}>
                  Built true<span className={styles.stop}>.</span>
                </IntroItem>
              </h1>
              <IntroItem kind="draw" {...intro.rules} className={`${styles.rule} ${styles.ruleCap}`} />
              <IntroItem
                kind="draw"
                delay={intro.rules.delay + 0.12}
                duration={intro.rules.duration}
                className={`${styles.rule} ${styles.ruleBase}`}
              />
            </div>

            <div className={styles.meta}>
              <IntroItem kind="fade" delay={copy.delay + copy.stagger} duration={copy.duration}>
                TGS Construction
              </IntroItem>
              <IntroItem kind="fade" delay={copy.delay + copy.stagger * 2} duration={copy.duration}>
                Plan · Build · Handover
              </IntroItem>
            </div>
          </div>
        }
        media={
          <IntroItem kind="wipeUp" {...intro.media} className={styles.mediaInner}>
            <HeroPicture />
          </IntroItem>
        }
      />
    </section>
  );
}
