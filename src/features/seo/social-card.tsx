import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import type { ProjectImage } from "@/features/projects/types";
import { SOCIAL_IMAGE_SIZE } from "./social";

/**
 * Renders the 1200 × 630 social preview cards at build time. Archivo comes
 * from static instances of the site's own variable font (fonts/, SIL OFL);
 * colours are the site tokens: ink #111111, paper #ffffff, orange #ff7f00.
 */
const INK = "#111111";
const PAPER = "#ffffff";
const ORANGE = "#ff7f00";
const RULE = "#3d3d3d";
const SOFT = "#bdbdbd";
const { width: W, height: H } = SOCIAL_IMAGE_SIZE;

async function fonts() {
  const [regular, medium] = await Promise.all([
    readFile(path.join(process.cwd(), "src/features/seo/fonts/Archivo-Regular.ttf")),
    readFile(path.join(process.cwd(), "src/features/seo/fonts/Archivo-Medium.ttf")),
  ]);
  return [
    { name: "Archivo", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Archivo", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

/** The supplied logo, light-on-dark version (the trimmed copy the site uses). */
async function logo() {
  const file = await readFile(path.join(process.cwd(), "public/brand/tgs-logo-dark.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}
const LOGO_RATIO = 353 / 570;

/**
 * The photograph's file as emitted by the build (`/_next/static/media/…`),
 * cropped to 1200 × 630 the way the site crops it (CSS object-position from
 * the record's `focus`). Returns null if the file cannot be read, so the
 * caller falls back to the branded card.
 */
async function croppedPhoto(image: ProjectImage) {
  const file = path.join(/*turbopackIgnore: true*/ process.cwd(), process.env.TGS_DIST_DIR || ".next", "static/media", path.basename(image.src.src));
  let input: Buffer;
  try {
    input = await readFile(file);
  } catch {
    console.error(`[social] Photograph for a preview card is missing from the build: ${path.basename(file)}`);
    return null;
  }
  const { width = 0, height = 0 } = await sharp(input).metadata();
  const [fx, fy] = (image.focus ?? "50% 50%").split(/\s+/).map((v) => Math.min(100, Math.max(0, parseFloat(v))) / 100);
  const scale = Math.max(W / width, H / height);
  const cropW = Math.round(W / scale);
  const cropH = Math.round(H / scale);
  const left = Math.round((width - cropW) * (Number.isFinite(fx) ? fx : 0.5));
  const top = Math.round((height - cropH) * (Number.isFinite(fy) ? fy : 0.5));
  const jpeg = await sharp(input)
    .extract({ left, top, width: cropW, height: cropH })
    .resize(W, H)
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}

/** Shortens a long title at a word boundary so it fits the card. */
function fitTitle(title: string, max: number) {
  if (title.length <= max) return title;
  const cut = title.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > max * 0.6 ? cut.lastIndexOf(" ") : cut.length).replace(/[\s,.;:—–-]+$/, "")}…`;
}

/** Type size by title length: legible as a ~300px-wide thumbnail, at most three lines. */
function titleSize(length: number) {
  if (length <= 22) return 104;
  if (length <= 40) return 84;
  if (length <= 64) return 68;
  return 58;
}

type CardInput = { title: string; eyebrow: string; photo?: ProjectImage };

/**
 * Returns the card as PNG, or as JPEG for photographic cards (a photograph
 * as PNG would be well over a megabyte).
 */
export async function renderSocialCard(input: CardInput | "default", format: "png" | "jpg" = "png") {
  const [fontData, logoSrc] = await Promise.all([fonts(), logo()]);
  const photo = input !== "default" && input.photo ? await croppedPhoto(input.photo) : null;

  const element =
    input === "default" ? (
      <BrandedCard logoSrc={logoSrc} eyebrow="Plan · Build · Handover">
        <div style={{ display: "flex", fontSize: 196, fontWeight: 500, letterSpacing: "-0.055em", lineHeight: 0.9 }}>
          Built true<span style={{ color: ORANGE }}>.</span>
        </div>
      </BrandedCard>
    ) : photo ? (
      <PhotoCard logoSrc={logoSrc} photoSrc={photo} eyebrow={input.eyebrow} title={fitTitle(input.title, 72)} />
    ) : (
      <BrandedCard logoSrc={logoSrc} eyebrow={input.eyebrow}>
        <TitleText title={fitTitle(input.title, 96)} />
      </BrandedCard>
    );

  const png = new ImageResponse(element, { ...SOCIAL_IMAGE_SIZE, fonts: fontData });
  if (format === "png") return png;
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "content-type": "image/jpeg" } });
}

function TitleText({ title, size = titleSize(title.length) }: { title: string; size?: number }) {
  return (
    <div
      style={{
        display: "flex",
        fontSize: size,
        fontWeight: 500,
        letterSpacing: "-0.04em",
        lineHeight: 1.02,
        maxHeight: size * 1.02 * 3 + 4,
        overflow: "hidden",
      }}
    >
      {title}
    </div>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: SOFT, letterSpacing: "-0.01em" }}>
      <div style={{ width: 16, height: 16, background: ORANGE, marginRight: 18 }} />
      {children}
    </div>
  );
}

/** Ink card: logo top left, drawing rules, eyebrow and title at the foot. */
function BrandedCard({ logoSrc, eyebrow, children }: { logoSrc: string; eyebrow: string; children: React.ReactNode }) {
  const logoW = 330;
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", background: INK, color: PAPER, fontFamily: "Archivo", position: "relative" }}>
      {/* Drawing-sheet rules: a frame line and column marks, as on the site's sheets. */}
      <div style={{ position: "absolute", left: 56, right: 56, top: 292, height: 1, background: RULE, display: "flex" }} />
      <div style={{ position: "absolute", left: 600, top: 0, height: 292, width: 1, background: RULE, display: "flex" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 14, background: ORANGE, display: "flex" }} />
      <div style={{ display: "flex", padding: "44px 56px 0" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by next/og, not a page */}
        <img src={logoSrc} width={logoW} height={Math.round(logoW * LOGO_RATIO)} alt="" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", flexGrow: 1, padding: "0 56px 62px", gap: 26 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        {children}
      </div>
    </div>
  );
}

/** Cleared photograph full bleed; logo and title on an ink panel at the foot. */
function PhotoCard({ logoSrc, photoSrc, eyebrow, title }: { logoSrc: string; photoSrc: string; eyebrow: string; title: string }) {
  const logoW = 210;
  const size = Math.min(titleSize(title.length), 64);
  return (
    <div style={{ width: W, height: H, display: "flex", position: "relative", fontFamily: "Archivo", color: PAPER, background: INK }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by next/og, not a page */}
      <img src={photoSrc} width={W} height={H} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 14,
          width: 780,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          padding: "34px 48px 40px",
          background: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by next/og, not a page */}
          <img src={logoSrc} width={logoW} height={Math.round(logoW * LOGO_RATIO)} alt="" />
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <TitleText title={title} size={size} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 14, background: ORANGE, display: "flex" }} />
    </div>
  );
}
