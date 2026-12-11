/* Video and caption files imported as URLs (see turbopack.rules in next.config.ts). */
declare module "*.mp4" {
  const url: string;
  export default url;
}

declare module "*.webm" {
  const url: string;
  export default url;
}

declare module "*.vtt" {
  const url: string;
  export default url;
}
