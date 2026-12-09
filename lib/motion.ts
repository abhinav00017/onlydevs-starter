/**
 * This site's motion values. The primitives in components/motion read from here, so the whole site moves with one
 * personality.
 *
 * Each client gets its own motion personality, taken from its context: a law firm slow and precise, a gym fast and
 * snappy, a bakery warm and patient. Set these once per site. See .claude/skills/site-design/motion.md.
 *
 * NEW PROJECT: the values below are THE COMMUNITY's (a cafe: fast out, long soft landing). They are placeholders.
 * Replace them with the client's own before building.
 */

/** Easing curves, as cubic-bezier points. */
export const EASES = {
  /** Entrances: reveals, lines, things arriving. */
  out: [0.22, 1, 0.36, 1],
  /** Things that cross the whole screen: covers, wipes. */
  inOut: [0.76, 0, 0.24, 1],
  /** Even motion: counters, progress. */
  count: [0.65, 0, 0.35, 1],
  /** A long settle: something big coming to rest. */
  settle: [0.16, 1, 0.3, 1],
} as const;

/** The site's main entrance curve. */
export const EASE = EASES.out;

/** Durations, in seconds. */
export const DURATION = {
  /** Hover states, small UI. */
  fast: 0.45,
  /** Most on-enter reveals. */
  base: 0.9,
  /** Headline lines, big entrances. */
  slow: 1.1,
  /** Full-screen covers. */
  cover: 0.9,
} as const;

/** Gaps between items that animate one after another, in seconds. */
export const STAGGER = {
  line: 0.09,
  letter: 0.035,
  item: 0.12,
} as const;

/** Springs for things that follow the pointer or the scroll. */
export const SPRING = {
  /** Magnetic buttons. */
  magnetic: { stiffness: 220, damping: 16, mass: 0.6 },
  /** Big things following the mouse. */
  parallax: { stiffness: 60, damping: 18 },
  /** Scroll-driven movement. */
  track: { stiffness: 120, damping: 30, mass: 0.3 },
} as const;

/** When an on-enter reveal fires: once, a little after the element's top crosses into view. */
export const IN_VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;
