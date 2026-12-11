import type { NextConfig } from "next";

/**
 * `TGS_TEST_BUILD=1` (npm run build:test / start:test / dev:test) makes a
 * separate test build in `.next-test`. In that build these modules are
 * swapped for local fixtures through aliases:
 *
 * - the project collection (populated, clearly labelled fixture records)
 * - the services collection, company story and approach guide
 * - the contact details (synthetic values)
 * - the enquiry test adapter (synthetic delivery: success and failure)
 * - careers content and openings, the application test intake (local
 *   storage, scanner and HR delivery), recognition entries and social
 *   profiles
 * - the analytics provider (a recorder that posts to a local receiver)
 *
 * Production builds never resolve the fixture modules, so fixture text,
 * images, video, the test adapters and synthetic social links cannot ship.
 *
 * Cache Components is deliberately off. The projects index reads the
 * `?status=` and `?page=` query on the server and must render complete HTML
 * without JavaScript. Unknown project slugs must also return a real 404
 * status. With Cache Components, both would stream after a 200 shell.
 */
const testBuild = process.env.TGS_TEST_BUILD === "1";
const distDir = testBuild ? ".next-test" : ".next";

const nextConfig: NextConfig = {
  distDir,
  /**
   * Fixed at build time, so one build always advertises one origin
   * (src/features/seo/origin.ts). SITE_ORIGIN is ignored by the test build.
   */
  env: {
    SITE_ORIGIN: process.env.SITE_ORIGIN ?? "",
    // The test build's reserved origin (never a real domain); empty in production builds.
    TGS_TEST_SITE_ORIGIN: testBuild ? process.env.TGS_TEST_SITE_ORIGIN || "https://fixture.tgs.example" : "",
    TGS_DIST_DIR: distDir,
  },
  experimental: {
    serverActions: {
      // Job applications carry a résumé of up to 5 MB (checked again in the action).
      // The margin lets a slightly larger file reach the action and get a clear error.
      bodySizeLimit: "8mb",
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
  },
  turbopack: {
    // Self-hosted video and its captions are imported as files and served from the build.
    rules: {
      "*.mp4": { type: "asset" },
      "*.webm": { type: "asset" },
      "*.vtt": { type: "asset" },
    },
    ...(testBuild && {
      resolveAlias: {
        "@/features/projects/data": "./test/fixtures/projects/data.ts",
        "@/features/services/data": "./test/fixtures/services.ts",
        "@/features/about/data": "./test/fixtures/about.ts",
        "@/features/approach/data": "./test/fixtures/approach.ts",
        "@/features/navigation/contact-details": "./test/fixtures/contact-details.ts",
        "@/features/contact/test-adapter": "./test/fixtures/enquiry-test-adapter.ts",
        "@/features/careers/data": "./test/fixtures/careers/data.ts",
        "@/features/careers/test-intake": "./test/fixtures/careers/test-intake.ts",
        "@/features/recognition/data": "./test/fixtures/recognition/data.ts",
        "@/features/navigation/social": "./test/fixtures/social.ts",
        "@/features/analytics/provider": "./test/fixtures/analytics-provider.ts",
      },
    }),
  },
};

export default nextConfig;
