import Image from "next/image";
import { GalleryStage } from "./GalleryStage";
import { stairImage } from "./images";
import styles from "./PhilosophyGallery.module.css";

/**
 * Transition from the hero into the philosophy section: a pinned stage where
 * the photograph grows from a small frame to full bleed between two words.
 */
export function PhilosophyGallery() {
  return (
    <div className={styles.gallery}>
      <GalleryStage
        topLabel="From the drawing"
        bottomLabel="To the site"
        leftWord="Drawn"
        rightWord="Built"
        image={
          <Image
            src={stairImage.src}
            alt={stairImage.alt}
            width={stairImage.width}
            height={stairImage.height}
            sizes="100vw"
            quality={75}
            className={styles.image}
          />
        }
      />
    </div>
  );
}
