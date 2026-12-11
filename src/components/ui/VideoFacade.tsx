"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Video, VideoSource } from "./video";
import styles from "./VideoFacade.module.css";

function fallbackHref(source: VideoSource) {
  return source.kind === "file" ? source.src : `https://www.youtube.com/watch?v=${source.id}`;
}

/**
 * Click-to-load video. Nothing is fetched from the video host until the
 * visitor chooses to play: the page shows the poster with a play control.
 * Activating it swaps in the player, which starts with captions on, and
 * moves focus to it. There is no autoplay on page load.
 *
 * The play control is a link to the video file (or the YouTube page), so the
 * video is still reachable without JavaScript.
 */
export function VideoFacade({ video, className }: { video: Video; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const playerRef = useRef<HTMLVideoElement & HTMLIFrameElement>(null);
  const { source } = video;
  const external = source.kind === "youtube";

  useEffect(() => {
    if (loaded) playerRef.current?.focus();
  }, [loaded]);

  return (
    <figure className={[styles.video, className].filter(Boolean).join(" ")}>
      <div className={styles.frame}>
        {loaded ? (
          source.kind === "file" ? (
            <video
              ref={playerRef}
              className={styles.player}
              controls
              autoPlay
              playsInline
              preload="metadata"
              poster={video.poster.src.src}
              aria-label={video.title}
            >
              <source src={source.src} type={source.type} />
              <track kind="captions" src={source.captions.src} srcLang={source.captions.srclang} label={source.captions.label} default />
            </video>
          ) : (
            <iframe
              ref={playerRef}
              className={styles.player}
              src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&cc_load_policy=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )
        ) : (
          <a
            href={fallbackHref(source)}
            className={styles.facade}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              setLoaded(true);
            }}
          >
            <Image src={video.poster.src} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" quality={75} placeholder="blur" />
            <span className={styles.play}>
              <span className={styles.icon} aria-hidden="true" />
              <span>
                Play video<span className="visually-hidden">: {video.title}</span>
                {video.duration && <span className={styles.duration}> {video.duration}</span>}
              </span>
            </span>
            <span className="visually-hidden">
              {" "}
              (captions available{external ? "; loads a YouTube player" : ""})
            </span>
          </a>
        )}
      </div>
      <figcaption className={styles.caption}>
        <span>{video.title}</span>
        <span className={styles.note}>Captions available{external ? " · Plays from YouTube" : ""}</span>
      </figcaption>
      {video.transcript && video.transcript.length > 0 && (
        <details className={styles.transcript}>
          <summary>Read the transcript</summary>
          {video.transcript.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </details>
      )}
    </figure>
  );
}
