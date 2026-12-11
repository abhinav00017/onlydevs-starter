# Motion

Every site moves with its own personality, taken from the client's context.
Motion should feel crafted, never noisy, and never generic.

## Motion personality

Before any animation, decide how this client moves. Take it from the rhythm and the feel of their world:

- A law firm: slow and precise. Long, settled easing. No bounce, no overshoot.
- A gym: fast and snappy. Short durations, hard stops, maybe a spring.
- A bakery: warm and patient. Soft easing, a little slow.
- A nightclub: sudden cuts and flicker, then stillness.

Write it in one line in the plan, with the context item it came from.
Then set `lib/motion.ts` once, for the whole site. All primitives read from it.

The values in the starter's `lib/motion.ts` are neutral placeholders: plain CSS curves and middle-of-the-road timings,
with no site's feel. Replace them for every client. Past clients' values are in `lessons.md`, for reference only.

## The values in lib/motion.ts

- `EASES`: named curves (`out` for entrances, `inOut` for full-screen moves, `count` for counters, `settle` for big things coming to rest). Rename or add curves if the personality needs them.
- `EASE`: the site's main entrance curve.
- `DURATION`, `STAGGER`, `SPRING`: timings and springs.
- `IN_VIEW`: when an on-enter reveal fires.

Do not invent curves inside sections. Add them to `lib/motion.ts`, so the site keeps one personality.

## Kinds of motion

Every section moves; the first screen moves the most (SKILL.md, step 4). What moves, and how, comes from the concept.
Named techniques, as a floor of ambition and not a menu, are in `motion-vocabulary.md`. These are the building blocks:

**On enter.** Plays once when an element scrolls into view. `Reveal`, `LineReveal`, or your own with `useInView`.

**After an intro.** Only if the site has an intro. Wait with `afterIntro` or `useIntro().done`.

**Scroll-linked.** Tied to the scroll position; runs both ways. `useScroll` with a `target` ref, then `useTransform`. Pinned sections, scrubbing, growth, parallax. `recipes/` shows past uses.

**Pointer.** Follows the mouse: `Magnetic`, drift, tilt. Check `e.pointerType === "mouse"`. Never on touch.

**Ambient.** A loop that runs on its own. Small and slow, or it becomes noise.

## Smooth scroll

`SmoothScroll` (Lenis) is opt-in. Wrap the page or the layout's children in it if the concept wants weighted scroll.
Leave it out if the browser's own scroll suits the client.
With it on: a scrollable panel inside the page needs `data-lenis-prevent`; "back to top" should use `useLenis()` from `lenis/react`.

## Reduce motion

With "reduce motion" on there is no animation. Everything shows at rest, and the page still reads well.
Three layers do this. Keep all three.

1. **The primitives check it in code.** Each calls `useReducedMotion()` and skips its start values. `Intro` does not render.
2. **`MotionProvider` in the layout** sets `MotionConfig reducedMotion="user"`, a net for hand-written motion.
3. **`app/globals.css`** kills CSS transitions and animations, hides `[data-intro]`, and shows `[data-reveal]` at rest.

When you build something new: read `useReducedMotion()`, give it a still version, put `data-reveal` on anything that starts hidden, and test it in `tests/`.

## Without JavaScript

The noscript style in `app/layout.tsx` hides the intro and shows `[data-reveal]` at rest.
Anything new that starts hidden needs `data-reveal` too.

## Known gotchas

- **Watch the wrapper, not the moving line.** A line that starts pushed out of an `overflow-hidden` mask is clipped, so it never counts as "in view", and it never shows. Watch an outer element that never moves. `LineReveal` does this; `tests/kit.test.tsx` checks it.
- **Keyframes with `initial={false}` jump to the end.** An animation like `animate={{ y: [0, -10, 0] }}` with `initial={false}` starts at its last frame. Give an explicit `initial` with real start values; switch it off only for reduce motion.
- **Motion runs transforms on the compositor (WAAPI).** In a browser check, `element.style.transform` may not show the live value. Use `element.getAnimations()` or `getComputedStyle(element).transform`.
- **`useScroll` with a target ref that never mounts throws in dev** ("Target ref is defined but not hydrated"). Put the ref on an element that always renders.
- **Hidden browser tabs pause animation frames.** If something looks stuck in a test browser, check that the tab is visible before calling it a bug.
- **Sticky breaks under `overflow: hidden`.** No ancestor between a sticky element and the page may have it. Use `overflow-x: clip` where you must clip.
- **Next 16 renamed `priority` to `preload` on `next/image`.** Use `preload` only on the photos seen first.
- **Reduce motion never hides text or a "Sample photo" tag.** If a site hides scroll-only layers under reduce motion, keep every label and text out of them.
- **Tune growth by measured size, not scroll progress.** The same scroll grows a small phone element far more. Check it on a 375-wide phone.
