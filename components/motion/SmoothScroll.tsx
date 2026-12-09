"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Smooth, weighted scrolling (Lenis). Opt-in: wrap a page (or the layout's children) in it when the client's
 * concept wants weight. Leave it out for the browser's own scroll, which costs no JavaScript.
 *
 * - Lenis turns itself off for "reduce motion".
 * - Anchor links scroll smoothly and stop clear of a fixed nav (`navOffset`, in px).
 * - A scrollable panel inside the page (a drawer, a chat) needs `data-lenis-prevent`, or it will not scroll.
 * - The lenis CSS is already imported in app/globals.css.
 */
export function SmoothScroll({ children, navOffset = 72, lerp = 0.09 }: { children: ReactNode; navOffset?: number; lerp?: number }) {
  return (
    <ReactLenis root options={{ lerp, anchors: { offset: -navOffset }, respectReducedMotion: true }}>
      {children}
    </ReactLenis>
  );
}
