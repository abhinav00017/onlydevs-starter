# Count-up number (THE COMMUNITY)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** One real number, enormous, counting up from 00 when it scrolls into view, with a word beside it in italic serif.

**Where it came from.** The room's confirmed capacity. The number was the fact visitors needed most to book.

**The technique.**
- `useInView(ref, { once: true })`, then `animate(0, to, { duration: 1.8, ease: EASES.settle, onUpdate })` into state.
- `tabular-nums`, padded to a fixed width, so it does not jitter.
- Screen readers get the final number (`aria-label`).

**Gotchas.**
- Only a confirmed number. Never invent one so there is something to count.
- Reduce motion: show the final number at once.
