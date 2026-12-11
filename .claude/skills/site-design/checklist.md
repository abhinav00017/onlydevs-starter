# Checklist before Abhinav sees it

Run every line. Say which ones you ran and which you could not.

## The four checks

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

All four pass. Paste the tail of each when you report.

## Freshness check

Write this out in the report, one row per signature moment:

| Signature moment | Context item it came from | Earlier client with something like it | Different how |
| --- | --- | --- | --- |
| … | … | none / THE COMMUNITY / Fitt Eats / … | … |

- [ ] Every signature moment names a real item from the client's context list.
- [ ] None of them is in `recipes/`, or on THE COMMUNITY (`~/passion-projects/the-community`), or on Fitt Eats (`~/passion-projects/fitt-eats`), or on any later onlydevs client. Open those sites and compare.
- [ ] Each one passes the "any client" test: it would make no sense on another client's site.
- [ ] No section layout is reused as is from an earlier client. New colours on an old layout counts as reuse.
- [ ] Fonts, colours, type scale, motion personality, images and the intro (or no intro) each name the context item they came from.
- [ ] The concept starts from a feeling, not from how the product is made.

## Wow check

- [ ] The first screen is the strongest moment on the page.
- [ ] Every section has its own movement. One or two are the big signatures.
- [ ] The headline face is attractive, modern and striking on its own. It is not the logo's face by default.
- [ ] The base is strict and quiet. The brand colour shows only in a few deliberate places.
- [ ] The photos are natural: the client's own, real people from Unsplash, or images from `docs/image-prompts.md`. No drawn, line-art or 3D product.
- [ ] Every image on the list in `docs/image-prompts.md` is a real photo, a received image, or a labelled stand-in. None is drawn or 3D-rendered.
- [ ] Each photo fits the facts (size of the room, what they sell, where they are). None is taken from another site or the references.
- [ ] `lib/motion.ts` and the tokens in `app/globals.css` hold this client's values, not the starter's placeholders.
- [ ] No design question left for Abhinav. Every choice is made, and explained in the "why" list.

## In a real browser

Run `npm run dev` and open the page. Make sure the browser tab is visible: hidden tabs pause animation frames.

The main session runs these checks: a subagent cannot start the preview.
Take screenshots only after any intro has finished. A reload plays it again.

Check at three sizes:

- **375 × 812** (phone)
- **1000 × 566** (short laptop)
- **1440 × 900** (desktop)

At each size:

- [ ] Scroll top to bottom, slowly, then fast. Nothing jumps, flickers or sticks.
- [ ] **No overlaps.** No photo, chip, badge or button sits on a headline or on body text. Measure if unsure: compare each element's box with the text's own boxes (a `Range` over each line), not a full-width heading box.
- [ ] No sideways scroll (`document.documentElement.scrollWidth` is the window width or less, allowing for the scrollbar).
- [ ] **Every section fits one screen** at 375 × 812 and 1440 × 900. Measure each section's height against `innerHeight`. Only a deliberate pinned or scroll sequence may be taller.
- [ ] Headlines are never cut off or broken mid-word.
- [ ] If there is an intro: it plays once, then the page starts. A reload in the same tab gets the quick fade.
- [ ] Every scroll-linked section runs forwards and backwards.
- [ ] **Nothing fixed covers the onlydevs credit** in the footer, at the very bottom of the page. Chat buttons, bubbles and cookie bars included.
- [ ] Photos load, are sharp, and are cropped well.
- [ ] Every sample photo is labelled.
- [ ] Normal cursor everywhere.
- [ ] No console errors.

On the 375 phone:

- [ ] Every scroll-linked section: screenshot at five or more scroll points. Nothing blows up, nothing meant to be covered shows, nothing scrolls sideways.

Once:

- [ ] The tab shows the client's favicon (`app/icon.png`, `app/apple-icon.png`), not the starter's.

## Reduce motion

- [ ] Turn on "reduce motion" (macOS: System Settings › Accessibility › Display › Reduce motion; or Chrome DevTools › Rendering › Emulate prefers-reduced-motion).
- [ ] No intro. No movement anywhere. Every section shows at rest and still reads well.
- [ ] Pinned sections fall back to plain layouts.
- [ ] Every text and every "Sample photo" tag still shows.

## Content

- [ ] **Only confirmed facts.** Name, address, phone, hours, prices, numbers: each one is in the brief or the decisions log.
- [ ] No made-up logos, numbers, reviews, quotes or testimonials.
- [ ] Nothing repeats without a reason.
- [ ] `lib/site.ts` holds the site-wide facts; nothing is hard-coded elsewhere.
- [ ] Every unconfirmed fact is marked `// CONFIRM:` in code and listed in `docs/confirm-with-client.md`.
- [ ] Grep the sibling repos in `~/passion-projects/` for each phone, WhatsApp and email. None may be copied from another client.
- [ ] If there is a map: it uses exact coordinates. A test checks no map URL holds the business name. Open the embed and the directions link in a browser.

## Access

- [ ] Tab through the page. Focus is always visible. The skip link works.
- [ ] Text contrast is 4.5:1 or more, including text on brand colours.
- [ ] Brand-coloured text is measured, not guessed. If the brand colour fails as text, add a darker text shade.

## Then

- Show Abhinav the finished draft locally, never a half-done build. Add the "why" list: each big choice and the context item it came from. Say what you tested and what you did not.
- Do not offer him design options to pick from. If he wants a change, he will say so.
- Collect his feedback, then fix it all in the next full round.
- Commit and push only after his OK. Deploy only on his word.
- Log his decisions in `.claude/memory/decisions.md`, dated, the same turn.
