import type { StaticImageData } from "next/image";

/* Video records for VideoFacade. Kept out of the client module so server code can call checkVideo. */

export type VideoSource =
  /** Self-hosted file with a WebVTT captions track (both imported, so the build serves them). */
  | {
      kind: "file";
      src: string;
      type: "video/mp4" | "video/webm";
      captions: { src: string; srclang: string; label: string };
    }
  /** YouTube video. `captioned: true` records that TGS has checked it has accurate captions. */
  | { kind: "youtube"; id: string; captioned: true };

export type Video = {
  title: string;
  /** Displayed length, e.g. "2:14". */
  duration?: string;
  poster: { src: StaticImageData; alt: string };
  source: VideoSource;
  /** Optional text version, shown in a disclosure under the player. */
  transcript?: readonly string[];
};

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

/** Fails the build on a video that cannot be played accessibly. */
export function checkVideo(video: Video, where: string) {
  if (!video.title.trim() || !video.poster.alt.trim()) throw new Error(`${where}: a video needs a title and poster alt text.`);
  if (video.source.kind === "youtube" && !YOUTUBE_ID.test(video.source.id)) {
    throw new Error(`${where}: "${video.source.id}" is not a YouTube video id.`);
  }
  return video;
}

