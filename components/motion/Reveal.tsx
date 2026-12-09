"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useIntro } from "@/components/motion/IntroState";
import { DURATION, EASE, IN_VIEW, STAGGER } from "@/lib/motion";

/**
 * Fades and lifts its children in, once, the first time they scroll into view.
 * `afterIntro`: plays when the intro finishes instead (only on a site with an intro). Shown at rest for "reduce motion" and without
 * JavaScript.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  afterIntro = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** How far it rises, in px. */
  y?: number;
  afterIntro?: boolean;
}) {
  const reduce = useReducedMotion();
  const { done } = useIntro();
  const shown = { opacity: 1, y: 0 };
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      {...(afterIntro ? { animate: done ? shown : undefined } : { whileInView: shown, viewport: IN_VIEW })}
      transition={{ duration: DURATION.base, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Headline lines that slide up from behind a mask.
 *
 * - On its own it plays when the block scrolls into view.
 * - `afterIntro`: plays when the intro finishes (only on a site with an intro).
 * - `play`: start it yourself; wins over both of the above.
 * - `tilt` leans each line as it rises, in degrees (0 is a straight rise).
 *
 * The outer block is what gets watched for "in view". Never watch the moving line itself: it starts pushed out of
 * its overflow-hidden mask, so it is clipped and never counts as visible, and the headline would never show.
 */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = STAGGER.line,
  tilt = 0,
  afterIntro = false,
  play,
}: {
  lines: readonly ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  tilt?: number;
  afterIntro?: boolean;
  play?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, IN_VIEW);
  const { done } = useIntro();
  const go = play ?? (afterIntro ? done : inView);

  return (
    <span ref={ref} data-line-reveal="" className={`block ${className ?? ""}`}>
      {lines.map((line, i) => (
        <span key={i} data-mask-line="" className="block overflow-hidden pb-[0.08em]">
          <motion.span
            data-reveal=""
            className={`block ${lineClassName ?? ""}`}
            initial={reduce ? false : { y: "110%", rotate: tilt }}
            animate={go ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: DURATION.slow, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
