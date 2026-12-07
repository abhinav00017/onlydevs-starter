import type { MetadataRoute } from "next";
import { PUBLIC_PATHS, SITE } from "@/lib/site";

/** Every public page, from lib/site.ts. No lastModified: it would only be a guess. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => ({ url: `${SITE.url}${path === "/" ? "" : path}`, priority: path === "/" ? 1 : 0.7 }));
}
