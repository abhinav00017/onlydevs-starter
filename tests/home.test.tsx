import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { SITE } from "@/lib/site";

describe("home page", () => {
  it("shows the site name as the heading", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(SITE.name);
  });
});
