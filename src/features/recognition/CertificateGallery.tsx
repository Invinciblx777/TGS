"use client";

import Image from "next/image";
import { useRef } from "react";
import { Lightbox, isPlainClick, type LightboxHandle } from "@/components/ui/Lightbox";
import type { ProjectImage } from "@/features/projects/types";
import styles from "./RecognitionPage.module.css";

/**
 * Certificate or ceremony images for one entry: a row of thumbnails, each a
 * link to the full-size file. With JavaScript a thumbnail opens the shared
 * Lightbox (previous/next, ←/→, swipe, Escape), and focus returns to the
 * thumbnail of the image last viewed.
 */
export function CertificateGallery({ images, title }: { images: readonly ProjectImage[]; title: string }) {
  const lightbox = useRef<LightboxHandle>(null);
  const triggers = useRef<(HTMLAnchorElement | null)[]>([]);
  const count = images.length;

  return (
    <div className={styles.gallery}>
      <ul className={styles.thumbs}>
        {images.map((image, index) => (
          <li key={`${image.src.src}-${index}`}>
            <a
              ref={(node) => {
                triggers.current[index] = node;
              }}
              href={image.src.src}
              className={styles.thumb}
              onClick={(event) => {
                if (!isPlainClick(event)) return;
                event.preventDefault();
                lightbox.current?.open(index);
              }}
            >
              <span className="visually-hidden">
                View image {index + 1} of {count} for {title}:{" "}
              </span>
              <Image src={image.src} alt={image.alt} fill sizes="8rem" quality={75} placeholder="blur" />
            </a>
          </li>
        ))}
      </ul>
      <Lightbox
        ref={lightbox}
        images={images}
        label={`${title}: images`}
        onClose={(index) => triggers.current[index]?.focus()}
      />
    </div>
  );
}
