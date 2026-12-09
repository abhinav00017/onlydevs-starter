/**
 * Browser APIs jsdom does not have, stubbed so the animated kit can render in tests.
 * They never fire, so scroll and in-view animations stay at their start values.
 */
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Unmount what each test rendered, so the next test starts from an empty page.
afterEach(cleanup);

class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

if (typeof window !== "undefined") {
  window.IntersectionObserver ??= Observer as unknown as typeof IntersectionObserver;
  window.ResizeObserver ??= Observer as unknown as typeof ResizeObserver;
  window.matchMedia ??= ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
}
