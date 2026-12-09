"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * A safety net for "reduce motion": any motion animation on the site (kit or hand-written) skips its transforms
 * when the visitor asks for less motion. The kit components go further and show everything at rest.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
