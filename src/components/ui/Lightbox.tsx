"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useImperativeHandle, useRef, useState, type Ref } from "react";
import styles from "./Lightbox.module.css";

export type LightboxImage = {
  src: StaticImageData;
  alt: string;
  caption?: string;
};

export type LightboxHandle = {
  /** Open the dialog at an image. */
  open(index: number): void;
};

type LightboxProps = {
  images: readonly LightboxImage[];
  /** Accessible name of the dialog, e.g. "Project title: enlarged images". */
  label: string;
  /** Called after the dialog closes with the index last shown, so the caller can return focus. */
  onClose(index: number): void;
  ref: Ref<LightboxHandle>;
};

const SWIPE_DISTANCE = 40;

/**
 * Enlarged-image dialog shared by the project gallery and the recognition
 * certificates. A modal <dialog>, so focus stays inside it and Escape
 * closes it natively. Previous/next buttons, ←/→ keys and touch swipe move
 * between images; a polite live region announces the position. The page
 * does not scroll behind it. The caller returns focus through onClose.
 *
 * Callers render each trigger as a link to the full-size file, so the
 * images stay reachable without JavaScript.
 */
export function Lightbox({ images, label, onClose, ref }: LightboxProps) {
  const [current, setCurrent] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const count = images.length;
  const image = images[current];

  const show = useCallback((index: number) => setCurrent(((index % count) + count) % count), [count]);

  useImperativeHandle(
    ref,
    () => ({
      open(index: number) {
        setCurrent(index);
        dialogRef.current?.showModal();
      },
    }),
    [],
  );

  const close = () => dialogRef.current?.close();

  const onKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(current - 1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-label={label}
      onKeyDown={onKeyDown}
      onClose={() => onClose(current)}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className={styles.bar}>
        <p className={styles.counter} aria-live="polite">
          Image {current + 1} of {count}
        </p>
        <button type="button" className={styles.close} onClick={close}>
          Close<span aria-hidden="true"> ×</span>
        </button>
      </div>

      <figure
        className={styles.stage}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") swipeStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeStart.current === null) return;
          const distance = event.clientX - swipeStart.current;
          swipeStart.current = null;
          if (count > 1 && Math.abs(distance) >= SWIPE_DISTANCE) show(current + (distance < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <div className={styles.stageImage}>
          {image && (
            <Image
              key={current}
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              quality={80}
              placeholder="blur"
              draggable={false}
            />
          )}
        </div>
        {image?.caption && <figcaption className={styles.stageCaption}>{image.caption}</figcaption>}
      </figure>

      {count > 1 && (
        <div className={styles.controls}>
          <button type="button" className={styles.step} onClick={() => show(current - 1)}>
            <span aria-hidden="true">←</span> Previous<span className="visually-hidden"> image</span>
          </button>
          <button type="button" className={styles.step} onClick={() => show(current + 1)}>
            Next<span className="visually-hidden"> image</span> <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </dialog>
  );
}

/** True for a plain left click that should open the dialog instead of following the link. */
export function isPlainClick(event: React.MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
