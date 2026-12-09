# Moving band of words (THE COMMUNITY, Fitt Eats)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** A band of huge words running across the screen.
- THE COMMUNITY: a black band that never stops. Scrolling speeds it up, flips its direction to match, and leans the words with the speed.
- Fitt Eats: a tilted ink band on green that moves only as you scroll past it.

**Where it came from.** THE COMMUNITY: the list of crowds the room hosts, never-ending. Fitt Eats: the rhythm of a day (lunch, dinner, your goal), set at an angle like a label on a box.

**The technique.**
- Loop: a base motion value moved each frame in `useAnimationFrame`. Two copies of the row, `x` wrapped between -50% and 0%. Scroll velocity from `useSpring(useVelocity(scrollY))` adds speed and sets direction; `skewX` maps velocity to ±10°.
- Scroll-only: `useScroll({ target: band, offset: ["start end", "end start"] })` mapped to `x` 0%→-30%, with three copies so it never runs out.

**Gotchas.**
- A tilted band shows its corners. Bleed it past the edges (negative side margins) and let `body { overflow-x: clip }` hide the rest.
- Screen readers: hide the moving copies (`aria-hidden`) and give one plain sentence (`sr-only`).
- Reduce motion: still.

**Sketch.**

```tsx
const wrap = (min: number, max: number, v: number) => ((((v - min) % (max - min)) + (max - min)) % (max - min)) + min;
const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
useAnimationFrame((_, delta) => { if (!reduce) base.set(base.get() + direction * speed * (delta / 1000)); });
```
