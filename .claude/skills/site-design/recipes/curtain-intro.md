# Curtain intro (THE COMMUNITY)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** A black full-screen cover. The name rises letter by letter, a counter runs from 000 to 100, then the cover lifts like a curtain and the hero starts.

**Where it came from.** A cafe that is a room people walk into. The curtain is a door opening on the room.

**The technique.**
- `components/motion/Intro.tsx` is the plumbing: timing, once per visit, reduce motion, the exit, `useIntro().done`.
- The look goes in its `children`: letters in an `overflow-hidden` line, each `initial={{ y: "105%" }}`, staggered by `STAGGER.letter`.
- The counter: `animate(0, 100, { duration, ease: EASES.count, onUpdate })` from `motion/react`, set into state.
- The lift: `exit={{ clipPath: "inset(0% 0% 100% 0%)" }}` with `EASES.inOut`.

**Gotchas.**
- Mark the visit seen only after the intro has played. React dev mode runs effects twice; marking early skips it.
- A counter inside a container with `opacity-60` stays dim. Put the opacity on the labels, not their parent.
- Hidden browser tabs pause animation frames, so the counter looks stuck at 000 in a background tab. Not a bug.

**A different intro is a different idea.** Fitt Eats drew a green ring round its logo, then glided the ring onto the rim of the hero plate (measured with `getBoundingClientRect`). That came from its plate, not from a curtain.

**Sketch.**

```tsx
<Intro seenKey="client-intro" duration={1.9} exit={{ clipPath: "inset(0% 0% 100% 0%)" }} className="bg-ink text-paper">
  <p className="flex overflow-hidden font-display text-[9vw]">
    {name.split("").map((ch, i) => (
      <motion.span key={i} className="inline-block" initial={{ y: "105%" }} animate={{ y: "0%" }}
        transition={{ duration: DURATION.base, ease: EASE, delay: 0.1 + i * STAGGER.letter }}>{ch}</motion.span>
    ))}
  </p>
</Intro>
```
