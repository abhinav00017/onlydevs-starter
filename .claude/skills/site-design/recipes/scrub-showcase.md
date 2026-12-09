# Scroll-scrubbed showcase (from the Fitt Eats idea)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** A section pins. A big media frame stays put; each next picture wipes up over the last as you scroll, and a list beside it lights the current item with a counter. Scrolling back runs it backwards. On phones it is a plain stack.

**Where it came from.** Fitt Eats' dishes, served one after another. Its build notes describe a sticky dish showcase that scrubs as you scroll; that code is not in the repo, so this recipe is a re-build of the idea, tested in the starter on 9 Dec 2026.

**The technique.**
- Section height `n × step svh` (about 90 svh per item), with a `sticky top-0 h-[100svh]` grid inside.
- `useScroll({ target: section, offset: ["start start", "end end"] })`.
- Layer `i` (from the second): `clipPath: inset(X% 0 0 0)` with X from 100 to 0 over `[i/n − 0.35/n, i/n + 0.35/n]`; the picture inside scales 1.18→1 at the same time.
- Active item: `useMotionValueEvent(progress, "change", p => setActive(floor(p × n)))`.

**Gotchas.**
- `useScroll` with a target ref that never mounts throws in dev ("Target ref is defined but not hydrated"). Put the ref on an element that always renders.
- Render the pinned layout only from lg up (`hidden lg:block`) and the stack below lg (`lg:hidden`). `display: none` keeps the hidden copy out of the accessibility tree and its lazy images unloaded.
- Reduce motion: the stack only.

**Sketch.**

```tsx
const cover = useTransform(progress, [at - half, at + half], [100, 0]);
const clipPath = useMotionTemplate`inset(${cover}% 0% 0% 0%)`;
<motion.div className="absolute inset-0" style={{ clipPath, zIndex: i }}>{media}</motion.div>
```
