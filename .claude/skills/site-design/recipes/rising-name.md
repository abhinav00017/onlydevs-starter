# Rising name in the footer (THE COMMUNITY)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** The last thing on the page: the client's name, huge, spread edge to edge. Its letters rise into place one by one, and the whole line lifts with the last bit of scroll.

**Where it came from.** The sign over the door, seen as you leave.

**The technique.**
- Letters as `inline-block` spans, each `initial={{ y: "100%" }}`, staggered by `STAGGER.letter`.
- Watch the outer wrapper with `useInView`, not the letters (they start out of view).
- The lift: `useScroll({ target: footer, offset: ["start end", "end end"] })` mapped to `y` 60%→0%.
- `justify-between` on a `flex` line spreads the letters to full width.
- Screen readers: the name once in `sr-only`, the letters `aria-hidden`.

**Gotchas.**
- The onlydevs credit sits in the bottom row above it. Nothing fixed may cover either.
- Reduce motion: shown at rest.
