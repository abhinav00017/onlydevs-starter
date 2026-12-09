# Words that light up (THE COMMUNITY)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** One big statement, every word faint. As it scrolls past, the words brighten one by one. A few words are in an italic serif.

**Where it came from.** A room filling up: one person, then another, until it is full.

**The technique.**
- `useScroll({ target: paragraph, offset: ["start 0.85", "end 0.45"] })`.
- Split into words. Word `i` maps progress `[i / n, (i + 1) / n]` to opacity `[0.14, 1]`.
- Keep a real space between word spans, so copy and paste reads normally.

**Gotchas.**
- One per site at most. Twice, it is a gimmick.
- Reduce motion: every word at full strength.

**Sketch.**

```tsx
words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / n, (i + 1) / n]} from={reduce ? 1 : 0.14}>{w}</Word>)
// Word: const opacity = useTransform(progress, range, [from, 1]);
```
