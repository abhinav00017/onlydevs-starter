import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BuiltBy } from "@/components/BuiltBy";
import { Intro } from "@/components/motion/Intro";
import { IntroProvider, useIntro } from "@/components/motion/IntroState";
import { Magnetic } from "@/components/motion/Magnetic";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";

/** Shows whether the intro has finished, so a test can read it. */
function Done() {
  return <span data-testid="done">{String(useIntro().done)}</span>;
}

describe("IntroState", () => {
  it("counts as done outside a provider, so a page without an intro plays at once", () => {
    render(<Done />);
    expect(screen.getByTestId("done").textContent).toBe("true");
  });
});

describe("Intro (optional shell)", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  it("holds the client's own content, then finishes after its duration and remembers the visit", () => {
    render(
      <IntroProvider>
        <Intro seenKey="test-intro" duration={1.5}>
          <p>Client opener</p>
        </Intro>
        <Done />
      </IntroProvider>,
    );
    expect(document.querySelector("[data-intro]")?.textContent).toBe("Client opener");
    expect(screen.getByTestId("done").textContent).toBe("false");

    act(() => vi.advanceTimersByTime(1600));
    expect(screen.getByTestId("done").textContent).toBe("true");
    expect(sessionStorage.getItem("test-intro")).toBe("1");
  });

  it("finishes at once on a second visit", () => {
    sessionStorage.setItem("test-intro", "1");
    render(
      <IntroProvider>
        <Intro seenKey="test-intro">
          <p>Client opener</p>
        </Intro>
        <Done />
      </IntroProvider>,
    );
    expect(screen.getByTestId("done").textContent).toBe("true");
  });
});

describe("Reveal", () => {
  it("starts hidden and lowered until it plays", () => {
    render(<Reveal>Body</Reveal>);
    const el = screen.getByText("Body") as HTMLElement;
    expect(el.style.opacity).toBe("0");
    expect(el.style.transform).toMatch(/translateY\(40px\)/);
  });

  it("with afterIntro, waits for the intro", () => {
    render(
      <IntroProvider>
        <Reveal afterIntro>Waits</Reveal>
      </IntroProvider>,
    );
    expect((screen.getByText("Waits") as HTMLElement).style.opacity).toBe("0");
  });
});

describe("LineReveal", () => {
  it("watches its outer block for 'in view', never a line pushed out of its mask", () => {
    const watched = new Set<Element>();
    const original = window.IntersectionObserver;
    window.IntersectionObserver = class {
      observe(el: Element) {
        watched.add(el);
      }
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    } as unknown as typeof IntersectionObserver;
    try {
      render(<LineReveal lines={["One", "Two"]} />);
      const block = document.querySelector("[data-line-reveal]")!;
      expect(watched.has(block)).toBe(true);
      for (const el of watched) expect((el as HTMLElement).style.transform).not.toMatch(/110%/);
    } finally {
      window.IntersectionObserver = original;
    }
  });

  it("starts each line below its mask until it plays", () => {
    render(<LineReveal lines={["One", "Two"]} play={false} />);
    const lines = document.querySelectorAll<HTMLElement>("[data-mask-line] > span");
    expect(lines).toHaveLength(2);
    lines.forEach((line) => expect(line.style.transform).toMatch(/110%/));
  });
});

describe("Magnetic", () => {
  it("wraps its child without changing it", () => {
    render(
      <Magnetic>
        <a href="#x">Go</a>
      </Magnetic>,
    );
    expect(screen.getByRole("link", { name: "Go" }).getAttribute("href")).toBe("#x");
  });
});

describe("Photo", () => {
  it("serves an Unsplash sample through the Unsplash loader, with its tag", () => {
    render(
      <div className="relative">
        <Photo name="sample" sizes="50vw" />
      </div>,
    );
    const img = screen.getByRole("img");
    expect(img.getAttribute("src")).toMatch(/^https:\/\/images\.unsplash\.com\/photo-.+[?&]auto=format/);
    expect(screen.getByText("Sample photo")).toBeTruthy();
  });

  it("can hide the tag for tiny frames", () => {
    render(
      <div className="relative">
        <Photo name="sample" sizes="50vw" hideSampleTag />
      </div>,
    );
    expect(screen.queryByText("Sample photo")).toBeNull();
  });
});

describe("BuiltBy (our credit)", () => {
  it("shows the normal wordmark by default", () => {
    render(<BuiltBy />);
    const img = document.querySelector("[data-built-by] img");
    expect(img?.getAttribute("src")).toBe("/brand/onlydevs-wordmark.png");
  });

  it("keeps our purple on a dark footer: the on-dark file, no invert filter", () => {
    render(<BuiltBy onDark />);
    const img = document.querySelector("[data-built-by] img");
    expect(img?.getAttribute("src")).toBe("/brand/onlydevs-wordmark-ondark.png");
    expect(img?.className).not.toMatch(/invert|brightness/);
  });
});
