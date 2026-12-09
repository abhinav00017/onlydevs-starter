"use client";

import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useIntro } from "@/components/motion/IntroState";
import { EASES } from "@/lib/motion";

/**
 * Optional. The plumbing for an opening intro. No site gets a loader by default: use it only when the client's
 * concept calls for an opener.
 *
 * It has no look of its own. The client's intro goes in `children`, built fresh from the site's context
 * (recipes/curtain-intro.md describes one past idea; do not copy it).
 *
 * What it handles:
 * - A full-screen cover (style it with `className`) that holds `children` for `duration` seconds, then leaves with
 *   `exit` and tells the hero to start (useIntro().done).
 * - Once per visit: a later page load in the same tab gets a quick fade (`seenKey` in sessionStorage).
 * - "Reduce motion": never shown. Without JavaScript: hidden by the noscript style in app/layout.tsx.
 *
 * Put it inside <IntroProvider>.
 */
export function Intro({
  seenKey,
  duration = 1.6,
  exit = { opacity: 0 },
  exitDuration = 0.7,
  className = "bg-ink text-paper",
  children,
}: {
  /** sessionStorage key, unique per site. */
  seenKey: string;
  /** Seconds the intro holds before it leaves. Keep it under about 2 s. */
  duration?: number;
  /** How the cover leaves, for example a wipe: { clipPath: "inset(0% 0% 100% 0%)" }. */
  exit?: TargetAndTransition;
  exitDuration?: number;
  className?: string;
  children: ReactNode;
}) {
  const { finish } = useIntro();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [quick, setQuick] = useState(false);

  useEffect(() => {
    if (reduce || sessionStorage.getItem(seenKey) === "1") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from sessionStorage, after mount
      setQuick(true);
      setVisible(false);
      finish();
      return;
    }
    const done = setTimeout(() => {
      // Marked seen only once it has played, so a re-run of this effect (React dev mode) does not skip it.
      sessionStorage.setItem(seenKey, "1");
      setVisible(false);
      finish();
    }, duration * 1000);
    return () => clearTimeout(done);
  }, [reduce, seenKey, duration, finish]);

  // "Reduce motion": gone at once, no exit. (Before hydration, globals.css already hides [data-intro].)
  if (reduce) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          aria-hidden="true"
          data-intro=""
          className={`fixed inset-0 z-[80] ${className}`}
          // Explicit start values, so a clipPath or transform exit has something to animate from.
          initial={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={quick ? { opacity: 0 } : exit}
          transition={{ duration: quick ? 0.2 : exitDuration, ease: EASES.inOut }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
