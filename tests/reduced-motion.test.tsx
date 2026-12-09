import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Intro } from "@/components/motion/Intro";
import { IntroProvider, useIntro } from "@/components/motion/IntroState";
import { LineReveal, Reveal } from "@/components/motion/Reveal";

// The visitor has "reduce motion" on.
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof import("motion/react")>()),
  useReducedMotion: () => true,
}));

/** Every inline style the primitives set, joined, to look for start-of-animation values. */
const styles = () =>
  Array.from(document.querySelectorAll<HTMLElement>("[style]"))
    .map((el) => el.getAttribute("style"))
    .join(" ");

function Done() {
  return <span data-testid="done">{String(useIntro().done)}</span>;
}

describe("with reduce motion on", () => {
  it("skips the intro entirely", () => {
    sessionStorage.clear();
    render(
      <IntroProvider>
        <Intro seenKey="rm-intro">
          <p>Opener</p>
        </Intro>
        <Done />
      </IntroProvider>,
    );
    expect(screen.getByTestId("done").textContent).toBe("true");
    expect(document.querySelector("[data-intro]")).toBeNull();
  });

  it("shows reveals and headline lines at rest", () => {
    render(
      <>
        <LineReveal lines={["One", "Two"]} play={false} />
        <Reveal>Body</Reveal>
      </>,
    );
    const s = styles();
    expect(s).not.toMatch(/110%|translateY\(40px\)/);
    expect(s).not.toMatch(/opacity:\s*0[;\s]/);
  });
});
