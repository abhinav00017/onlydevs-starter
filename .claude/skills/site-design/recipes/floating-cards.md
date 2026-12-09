# Floating-card hero (THE COMMUNITY)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.
> This exact look (polaroids round a centred headline that shrinks) is a named COMMUNITY signature.

**The idea.** A huge centred headline. Four photo cards (white polaroid frames) float in the side gutters, tilted. They drift against the mouse at different depths, bob gently, and fly out to the corners as you scroll, while the headline shrinks and sinks.

**Where it came from.** People arriving in a room from all sides. Each card is a crowd (bikers, comedians, friends) with a handwritten-style caption.

**The technique.**
- Mouse: on the section's `pointermove` (mouse only), set two motion values to the pointer's position from -0.5 to 0.5. Smooth them with `useSpring(SPRING.parallax)`. Each card moves by `value * depth * -2`.
- Fly-out: `useScroll({ target: hero, offset: ["start start", "end start"] })`. Each card maps progress 0→1 to its own `[x, y]` in px.
- Combine both into one `x` and `y` with `useTransform(() => px.get() + flyX.get())`.
- Headline: `scale` 1→0.82 and `y` 0→30% on the same progress.
- Entrance after the intro: `initial={{ opacity: 0, scale: 0.6, rotate: 0 }}`, `animate` to the card's tilt when `useIntro().done`.

**Gotchas.**
- **Cards sat on the headline.** Abhinav: "looks a bit merged". Fix: from sm up the headline owns the middle 70% of the width; cards stay in gutters under 15% each. On phones two cards sit above the headline (big top padding) and two hide. Check by measuring each card against the headline's text boxes (a `Range` per line), not the full-width `h1` box.
- The bob is a keyframe loop. With `initial={false}` it jumps to its last frame; give explicit start values.
- Reduce motion: cards at rest, tilted with a plain style, no drift, no fly-out, no shrink.

**Sketch.**

```tsx
const px = useTransform(mx, (v) => v * depth * -2);
const flyX = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : fly[0]]);
const x = useTransform(() => px.get() + flyX.get());
<motion.figure className={`absolute ${pos}`} style={{ x, y }}
  initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: 0 }}
  animate={done && !reduce ? { opacity: 1, scale: 1, rotate } : undefined} />
```
