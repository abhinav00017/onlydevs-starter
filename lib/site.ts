/**
 * Site-wide facts. Change them here, nowhere else.
 * New project: fill these in first.
 */
export const SITE = {
  name: "Project name",
  domain: "example.com",
  url: "https://example.com",
  tagline: "One line on what this project does.",
  email: "hello@example.com",
} as const;

/**
 * The onlydevs credit. Every client site shows it, small, in the footer's bottom row: "Site by" and our logo,
 * linking to our site. Render it with <BuiltBy /> from components/BuiltBy.tsx. Do not change it per project.
 */
export const BUILT_BY = {
  label: "Site by onlydevs",
  lead: "Site by",
  url: "https://onlydevs.co.in",
  /** The onlydevs wordmark (purple "only", dark "devs"). 1256 × 440. */
  logo: { src: "/brand/onlydevs-wordmark.png", alt: "onlydevs", width: 1256, height: 440 },
  /** The same wordmark for dark footers (purple "only", white "devs"). 1256 × 440. */
  logoOnDark: { src: "/brand/onlydevs-wordmark-ondark.png", width: 1256, height: 440 },
} as const;

/** Every public page, for the sitemap. Add new pages here. */
export const PUBLIC_PATHS: readonly string[] = ["/"];
