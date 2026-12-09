# Object hero (Fitt Eats)

> Inspiration only. Build a fresh version per client, from its context. Never copy as is.

**The idea.** One object from the business, centred and alive. Fitt Eats: a round plate photo turning slowly inside a ring of words that turns the other way, two time chips on its rim, a small 3D tilt with the mouse. On scroll the plate grows and floods green until it becomes the next section.

**Where it came from.** The plate: the thing a meal subscription delivers, twice a day. The concept was "the plate", and the circle came back across the site (rings, dots, the price inside a rim).

**The technique.**
- The ring of words: SVG `textPath` on a circle, `textLength` fitted to the circumference.
- Spin: a motion value advanced in `useAnimationFrame`; scroll adds to it.
- Tilt: pointer position → `rotateX`/`rotateY` through `useSpring`, inside `perspective`.
- Growth: measure how far the object must scale for its circle to cover the screen (distance to the farthest corner × 2 / its width). Map scroll to that scale. A green layer's opacity follows the same progress.

**Gotchas.**
- On phones the sample photo blew up to fill the screen before the green covered it. Fix: below lg, the green also follows the scale, fully green by 1.65×.
- A label on a growing object grows too. Counter-scale it (`1 / scale`).
- Reduce motion: no pin, no spin, no tilt, no growth.
