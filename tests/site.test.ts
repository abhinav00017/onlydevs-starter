import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { SITE } from "@/lib/site";

describe("site facts", () => {
  it("has a name, an https url and an email", () => {
    expect(SITE.name.length).toBeGreaterThan(0);
    expect(SITE.url).toMatch(/^https:\/\//);
    expect(SITE.email).toContain("@");
  });

  it("lists the home page in the sitemap", () => {
    expect(sitemap().map((e) => e.url)).toContain(SITE.url);
  });

  it("points robots at the sitemap", () => {
    expect(robots().sitemap).toBe(`${SITE.url}/sitemap.xml`);
  });
});
