/**
 * This site's motion values. The primitives in components/motion read from here, so the whole site moves with one
 * personality.
 *
 * Each client gets its own motion personality, taken from its context: a law firm slow and precise, a gym fast and
 * snappy, a bakery warm and patient. Set these once per site. See .claude/skills/site-design/motion.md.
 *
 * NEW PROJECT: the values below are neutral placeholders. They are the plain CSS curves and middle-of-the-road
 * timings, chosen to carry no site's feel. Replace them with the client's own before building.
 */

/** Easing curves, as cubic-bezier points. */
export const EASES = {
  /** Entrances: reveals, lines, things arriving. Plain CSS ease-out. */
  out: [0, 0, 0.58, 1],
  /** Things that cross the whole screen: covers, wipes. Plain CSS ease-in-out. */
  inOut: [0.42, 0, 0.58, 1],
  /** Even motion: counters, progress. Linear. */
  count: [0, 0, 1, 1],
  /** Something big coming to rest. Plain CSS ease. */
  settle: [0.25, 0.1, 0.25, 1],
} as const;

/** The site's main entrance curve. */
export const EASE = EASES.out;

/** Durations, in seconds. */
export const DURATION = {
  /** Hover states, small UI. */
  fast: 0.25,
  /** Most on-enter reveals. */
  base: 0.5,
  /** Headline lines, big entrances. */
  slow: 0.7,
  /** Full-screen covers. */
  cover: 0.6,
} as const;

/** Gaps between items that animate one after another, in seconds. */
export const STAGGER = {
  line: 0.08,
  letter: 0.03,
  item: 0.1,
} as const;

/** Springs for things that follow the pointer or the scroll. Critically damped-ish: no bounce. */
export const SPRING = {
  /** Magnetic buttons. */
  magnetic: { stiffness: 150, damping: 20, mass: 1 },
  /** Big things following the mouse. */
  parallax: { stiffness: 100, damping: 25, mass: 1 },
  /** Scroll-driven movement. */
  track: { stiffness: 100, damping: 30, mass: 1 },
} as const;

/** When an on-enter reveal fires: once, when a fifth of the element is in view. */
export const IN_VIEW = { once: true, amount: 0.2 } as const;
