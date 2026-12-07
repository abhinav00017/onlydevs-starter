import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { BUILT_BY, SITE } from "@/lib/site";

describe("home page", () => {
  it("shows the site name as the heading", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(SITE.name);
  });

  it("credits onlydevs in the footer, with our logo and a link to our site", () => {
    render(<Home />);
    const credit = screen.getByRole("link", { name: BUILT_BY.label });
    expect(credit.getAttribute("href")).toBe("https://onlydevs.co.in");
    expect(credit.getAttribute("target")).toBe("_blank");
    expect(credit.querySelector("img")?.getAttribute("src")).toBe("/brand/onlydevs-wordmark.png");
    expect(credit.closest("footer")).not.toBeNull();
  });
});
