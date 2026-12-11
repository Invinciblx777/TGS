"use client";

import Image from "next/image";
import { useRef } from "react";
import { Lightbox, isPlainClick, type LightboxHandle } from "@/components/ui/Lightbox";
import type { ProjectImage } from "./types";
import styles from "./ProjectGallery.module.css";

type Layout = "wide" | "center" | "left" | "right";

/**
 * Reference gallery rhythm (1425px): wide 1336 × 776, centred 646 × 778,
 * a pair of 646 × 778, centred, then repeat. A pair that would be left
 * without a partner is centred instead.
 */
function layoutFor(count: number): Layout[] {
  const cycle: Layout[] = ["wide", "center", "left", "right", "center"];
  const layout = Array.from({ length: count }, (_, i) => cycle[i % cycle.length]);
  if (layout[count - 1] === "left") layout[count - 1] = "center";
  return layout;
}

const SIZES: Record<Layout, string> = {
  wide: "100vw",
  center: "(min-width: 1024px) 50vw, (min-width: 768px) 84vw, 100vw",
  left: "(min-width: 768px) 50vw, 100vw",
  right: "(min-width: 768px) 50vw, 100vw",
};

/**
 * Gallery with an enlarged view. Each image is a link to the full-size
 * file, so it works without JavaScript. With JavaScript, it opens the
 * shared Lightbox dialog instead (previous/next, arrow keys, swipe, Escape)
 * and focus returns to the image last viewed.
 */
export function ProjectGallery({ images, projectTitle }: { images: readonly ProjectImage[]; projectTitle: string }) {
  const lightbox = useRef<LightboxHandle>(null);
  const triggers = useRef<(HTMLAnchorElement | null)[]>([]);
  const layout = layoutFor(images.length);
  const count = images.length;

  const open = (index: number) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    lightbox.current?.open(index);
  };

  return (
    <section className={styles.gallery} aria-labelledby="gallery-title">
      <h2 id="gallery-title" className="visually-hidden">
        Gallery
      </h2>
      <ul className={`grid ${styles.list}`}>
        {images.map((item, index) => (
          <li key={`${item.src.src}-${index}`} className={styles.item} data-layout={layout[index]}>
            <figure>
              <a
                ref={(node) => {
                  triggers.current[index] = node;
                }}
                href={item.src.src}
                className={styles.open}
                onClick={open(index)}
              >
                <span className="visually-hidden">
                  Enlarge image {index + 1} of {count}:{" "}
                </span>
                <span className={styles.frame}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={SIZES[layout[index]]}
                    quality={75}
                    placeholder="blur"
                    style={{ objectPosition: item.focus ?? "50% 50%" }}
                  />
                </span>
              </a>
              {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <Lightbox
        ref={lightbox}
        images={images}
        label={`${projectTitle}: enlarged images`}
        onClose={(index) => triggers.current[index]?.focus()}
      />
    </section>
  );
}
