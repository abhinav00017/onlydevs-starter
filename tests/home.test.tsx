import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { BUILT_BY } from "@/lib/site";

describe("home page (the primitives test bench)", () => {
  it("has one main heading", () => {
    render(<Home />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("credits onlydevs in the footer, with our logo and a link to our site", () => {
    render(<Home />);
    const credit = screen.getByRole("link", { name: BUILT_BY.label });
    expect(credit.getAttribute("href")).toBe("https://onlydevs.co.in");
    expect(credit.getAttribute("target")).toBe("_blank");
    expect(credit.querySelector("img")?.getAttribute("src")).toBe("/brand/onlydevs-wordmark.png");
    expect(credit.closest("footer")).not.toBeNull();
  });

  it("labels every sample photo", () => {
    render(<Home />);
    const samples = Array.from(document.querySelectorAll("img")).filter((img) => img.src.includes("images.unsplash.com"));
    expect(samples.length).toBeGreaterThan(0);
    for (const img of samples) expect(img.parentElement?.textContent, img.alt).toMatch(/Sample photo/i);
  });
});
