"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import type { EmployeeStory } from "./types";
import styles from "./Careers.module.css";

const noop = () => () => {};

/**
 * Employee stories (C5). Without JavaScript every story is listed. With
 * JavaScript they become a carousel showing one story at a time, with
 * labelled Previous/Next buttons and a polite "Story 2 of 3" status, after
 * the reference's counter-and-caption carousel. It never advances on its
 * own. Each newly shown story fades in (instantly with reduced motion).
 */
export function StoriesCarousel({ stories, id }: { stories: readonly EmployeeStory[]; id: string }) {
  // false in the server HTML, true once hydrated: the carousel needs JavaScript.
  const enhanced = useSyncExternalStore(noop, () => true, () => false);
  const [current, setCurrent] = useState(0);
  const count = stories.length;
  const carousel = enhanced && count > 1;

  const step = (delta: number) => setCurrent((index) => (index + delta + count) % count);

  return (
    <div
      className={styles.stories}
      role={carousel ? "region" : undefined}
      aria-roledescription={carousel ? "carousel" : undefined}
      aria-label={carousel ? "Employee stories" : undefined}
    >
      <ul id={`${id}-slides`} className={styles.storyList}>
        {stories.map((story, index) => (
          <li
            key={story.name}
            className={styles.story}
            hidden={carousel && index !== current}
            role={carousel ? "group" : undefined}
            aria-roledescription={carousel ? "slide" : undefined}
            aria-label={carousel ? `${index + 1} of ${count}: ${story.name}` : undefined}
          >
            <figure className={`grid ${styles.storyFigure}`}>
              <blockquote className={styles.quote}>
                <p className="text-h3">“{story.quote}”</p>
                {story.story?.map((paragraph) => (
                  <p key={paragraph} className={styles.storyText}>
                    {paragraph}
                  </p>
                ))}
              </blockquote>
              <figcaption className={styles.storyCaption}>
                <span>{story.name}</span>
                <span className={styles.storyRole}>{story.role}</span>
              </figcaption>
              {story.image && (
                <div className={styles.portrait}>
                  <Image
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    quality={75}
                    placeholder="blur"
                    style={{ objectPosition: story.image.focus ?? "50% 50%" }}
                  />
                </div>
              )}
            </figure>
          </li>
        ))}
      </ul>

      {carousel && (
        <div className={styles.storyControls}>
          <p className={styles.storyCounter} aria-live="polite" aria-atomic="true">
            <span className="visually-hidden">Story </span>
            {current + 1}
            <span aria-hidden="true">/</span>
            <span className="visually-hidden"> of </span>
            {count}
          </p>
          <div className={styles.storyButtons}>
            <button type="button" className={styles.storyButton} aria-controls={`${id}-slides`} onClick={() => step(-1)}>
              <span aria-hidden="true">←</span> Previous story
            </button>
            <button type="button" className={styles.storyButton} aria-controls={`${id}-slides`} onClick={() => step(1)}>
              Next story <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
