# Pinned photo opening (THE COMMUNITY)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** A tall section pins. Small scattered photos fly out and fade. The centre photo's frame opens until it fills the screen, darkens, and a huge line lands on top, its letter-spacing tightening as it scales down.

**Where it came from.** Stepping into the room: the bits of life around it fall away and the place itself comes into focus.

**The technique.**
- A section `h-[300vh]` with a `sticky top-0 h-[100svh]` inner frame. `useScroll({ target, offset: ["start start", "end end"] })`.
- The opening: `clipPath` from `inset(30% 37% 30% 37% round 16px)` to `inset(0% 0% 0% 0%)`, built with `useMotionTemplate`.
- The photo inside scales 1.35→1 at the same time, so it feels like a camera pulling back.
- The line: opacity 0→1, scale 1.25→1 and `letterSpacing` 0.08em→-0.04em over the last third.

**Gotchas.**
- No ancestor between the sticky frame and the page may have `overflow: hidden`. Use `overflow-x: clip` where you must clip.
- Reduce motion: open frame, no scatter, line shown; or drop the pin and show the photo and line plainly.

**Sketch.**

```tsx
const inset = useTransform(p, [0.05, 0.55], [30, 0]);
const insetX = useTransform(p, [0.05, 0.55], [37, 0]);
const clipPath = useMotionTemplate`inset(${inset}% ${insetX}% ${inset}% ${insetX}% round 16px)`;
<section ref={ref} className="relative h-[300vh]">
  <div className="sticky top-0 h-[100svh] overflow-hidden">
    <motion.div className="absolute inset-0" style={{ clipPath }}>{photo}</motion.div>
  </div>
</section>
```
