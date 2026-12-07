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

/** Every public page, for the sitemap. Add new pages here. */
export const PUBLIC_PATHS: readonly string[] = ["/"];
