/**
 * next/image loader for Unsplash photos. Unsplash's image host resizes and compresses on its side, so the Next.js
 * image optimizer is not needed for them. components/ui/Photo.tsx passes it only for images.unsplash.com sources.
 *
 * Do not set it as the global `images.loaderFile` in next.config.ts: then every next/image goes through it, and local
 * files (/brand/logo.png, the client's own photos) break.
 */
export default function unsplashLoader({ src, width, quality }: { src: string; width: number; quality?: number }): string {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 70));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
}
