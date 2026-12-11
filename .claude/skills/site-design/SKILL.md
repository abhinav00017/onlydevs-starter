---
name: site-design
description: The onlydevs design playbook. Use it whenever you build, redesign or restyle a client website from this starter, or add or rework a page or a section of one. It starts from the client's own context and covers the concept, signature moments, fonts, colours, layout, motion, natural photos and the checks before Abhinav sees it. Use it even if the request only says "make the hero", "add a section", "make it look better" or "make it crazy good".
---

# Site design

Abhinav: "every site must be in its own creativity and crazy good, and have their own creativity by their context."

That is the whole brief. Every site gets the same level of craft. Every site gets its own ideas.
The ideas come from the client's context: what they do, their people, their place, their things, their day.

## The bar

The bar is a set of qualities, not a past site:

- **Commitment to one idea.** The whole site serves one concept, all the way through.
- **A first screen that wows.** The opening is the strongest moment on the page.
- **Real craft in motion.** Every section moves, timed and eased. Nothing jitters, nothing feels random.
- **Confident type.** The headline face is striking on its own, and set with care.
- **Natural photos.** Real people, real places, real products. Never a drawing standing in for a photo.
- **Nothing generic.** Every moment could only belong to this client.
- **Every detail checked.** Every screen size, reduce motion, honest content, the credit.

No earlier site is a layout to aim at. THE COMMUNITY reached this bar for a cafe; Fitt Eats reached it for a meal plan
only once it found its own idea (`lessons.md`). The next client reaches it with ideas from its own world.

## Asking versus deciding

Abhinav: "u shouldn't be asking every design decision, coz that's where ur creativity comes in ryt?"

- **Claude asks only about facts it cannot know:** the business, the client's world, confirmed facts (phone, hours, prices, names), real photos, must-haves, hard no's, and budget for paid libraries or services.
- **Claude decides all design on its own:** the concept, signature moments, fonts, colours, type scale, layout, sections, image placement, motion personality, and whether there is an intro.
- **Never ask Abhinav to pick between design options.** Make the call, build it, and explain it.
- What the client has already fixed (their logo, their brand colours, their hard no's) is a fact. Never recolour or redraw the logo.
- How much of a brand colour the site uses is design, not a fact. The base is strict and quiet; the brand colour is a small accent.

## The order of work

Do these in order. Do not write section code before step 7.

The session that runs the kickoff does every step itself, up to showing the draft.
It writes the concept and builds the full first draft. No subagent designs it or builds it.
This is a deliberate exception to Abhinav's global "subagents build" rule, for client site design (Abhinav, 11 Dec 2026).
Subagents may take side jobs: tests, a port of the Ogi chat, image prompts, checks. They may also take small fixes later.

1. **Interview Abhinav to fill the brief.** Do not hand him a form. Ask him short questions, a few at a time (two or three per message), in plain English, using "Interview questions" in `docs/brief-template.md`. Facts and the client's world only: the business, the client's world (people, place, things, rhythm of the day, customers' words, signs and print), confirmed facts, photos, must-haves, things to avoid, what the client has already fixed, and budget.
   - Ask about facts, never guess them. Follow up on vague answers.
   - Never ask which fonts, colours, layout, feel or "vibe" he wants. That is Claude's job.
   - Anything he does not know yet is written as "not known yet". Never fill a gap with a guess.
   - Then write the filled brief to `docs/brief.md` and show it to him. Get his OK on the facts before step 3.
   - If he prefers to fill the template himself, let him, then ask about any blank or vague line.
   - Make the favicon now: `app/icon.png` (512) and `app/apple-icon.png` (180), from the client's own logo or initials. Its design is yours.
   - **References.** Open and run every reference he gives, then write an audit. If he gives none, find your own: an industry avoid list and crazy-good sites from any industry. See `concept.md`, "References, given or found".
   - **A thin world.** If the client's world looks small, dig before you accept it. See `concept.md`, "When the client's world is thin".
   - Start `docs/image-prompts.md` now, from `docs/image-prompts-template.md`. List the images the brief already calls for, and write their prompts. Abhinav can run them while you design. See `images.md`.
2. **List the client's world.** From the brief, before any section, font or motion choice. Write it down:
   - **What they do**, in their own words.
   - **The people:** who comes, who works there, what they want.
   - **The place:** the street, the room, the light, the sounds.
   - **The objects:** what they touch every day (cups, plates, weights, files, scissors, dough).
   - **The rhythm:** their day, their week, their season. Opening, rush, closing.
   - **Their customers' words:** how customers talk about them. Slang, phrases, reviews they confirmed.
3. **Find the concept.** Start from how a visitor should feel in the first five seconds. Then pick the item on the list that carries that feeling. Not how the product is made. See `concept.md`.
4. **Invent the moments.** Every section gets its own movement, tied to scroll where it fits. One or two of them are the big signature moments. The first screen is the strongest. Each must trace back to an item on the list. `motion-vocabulary.md` sets the floor of ambition, not the menu. See "The freshness rules" below.
5. **Choose everything else from the context, not from defaults.** Fonts (`fonts.md`: striking first), colours (`app/globals.css` tokens: a quiet base, the brand colour as an accent), type scale, layout and sections (`sections.md`), images (`images.md`), motion personality (`lib/motion.ts`, `motion.md`), and whether there is an intro at all. Write one line per choice saying which context item it came from. Log them in the project's decisions.
6. **Get natural photos before any section code.** Finish the image list in `docs/image-prompts.md`: every image, section by section. The client's real photos first. Every other image gets a prompt; Unsplash photos of real people are stand-ins until it arrives. Never draw, line-art or 3D-render the product instead. Pick by eye, and check each photo against the facts. See `images.md`.
7. **Build the full draft.** With the primitives in `components/motion/` and fresh code in the project's own `components/sections/`. No approval gate before this: Abhinav reacts to a finished thing, not a plan. Every section fits one screen, unless it is a deliberate pinned sequence.
8. **Check it.** Every line of `checklist.md`, including the freshness check, in a real browser.
9. **Show it locally, with a short "why" list.** Only the full draft: never show Abhinav a half-done build. Each big choice (concept, each signature moment, type, colour, motion personality, intro or not) and the context item it came from. Say what you tested and what you did not.
10. **Take his feedback.** Collect it, then fix it all in the next full round. Do not relay changes into a build mid-way. His reactions go into the project's `.claude/memory/decisions.md`, dated. If a reaction applies to every client, add it to `lessons.md` in the starter too.

## The freshness rules

- **Context first.** Every signature moment comes from something on the client's world list. If you cannot name the item, the moment fails.
- **The "any client" test.** If a moment could sit on another client's site unchanged, it fails. Rework it until it only makes sense here.
- **Invent most moments for every site.** Every section moves; one or two moments are the big signatures. Most of the site is invented from the client's world. Every site invents at least one move of its own.
- **Reuse sometimes, when it truly fits.** A move or a layout from an earlier client site may come back when it truly fits this client. Abhinav: "u can some times, not like never". Reshape it for this client: its content, photos, type and timing. Never drop it in unchanged.
- **Never copy a whole earlier site or its look.** Not THE COMMUNITY, not Fitt Eats, not any later client. Re-skinning a whole site (new colours, same page) is copying.
- **Name every reuse.** In the "why" list, name any reused move or layout and say why it fits this client.
- **Recipes teach technique.** `recipes/` explains how earlier moments worked (a pinned scroll, a mask reveal, a scroll-linked growth). Read them to learn how. If one comes back, it follows the reuse rules above.
- **The kit is plumbing only.** `components/motion/` is how things move (reveals, timing, reduce motion). It decides nothing about what a section looks like.

## The rules that never change

These are rules, not taste. Taste (scale, palette, motion vocabulary) comes from each client's context.

- **One concept per site.** Every section, font and move serves it. If a section does not, cut it.
- **Never the same site twice.** No whole site or look copied from an earlier client. A move or layout may come back sometimes, reshaped and named (see "The freshness rules").
- **Honest content only.** Only facts the client confirmed. No made-up phone numbers, hours, prices, menus, numbers, logos, reviews or quotes. Sample photos are labelled.
- **Phones first.** Design at 375 wide first. Then widen.
- **Reduce motion is respected everywhere.** With it on, there is no animation and everything is shown at rest.
- **Normal cursor.** No custom cursors, on any client site (Abhinav, 9 Dec 2026).
- **Our credit stays visible.** `<BuiltBy />` in the footer's bottom row. Nothing fixed (a chat bubble, a button) may cover it.
- **Ask about facts, never guess them. Decide design yourself.** If a fact or a photo is unclear, ask Abhinav. Never ask him to choose a design.
- **Run the checks.** `checklist.md`, every line, before Abhinav sees it.

## The kit: plumbing only

These decide how things move, never what a section looks like. Use them inside your own fresh sections.

| Piece | What it does |
| --- | --- |
| `lib/motion.ts` | The site's motion values: easings, durations, staggers, springs. The starter's values are placeholders; set the client's own motion personality. |
| `components/motion/MotionProvider` | Makes all motion respect "reduce motion". Already in the layout. |
| `components/motion/SmoothScroll` | Weighted scrolling (Lenis). Opt-in per page or layout. |
| `components/motion/Intro`, `IntroState` | Optional. Plumbing for an opener (a cover, its timing, once per visit, reduce motion, the exit) and `useIntro()` for what waits on it. No site gets an intro by default; use it only when the concept calls for one. The look is yours to build inside it. |
| `components/motion/Reveal` | `Reveal` (fade and lift on enter, or after the intro) and `LineReveal` (lines rise from behind a mask). |
| `components/motion/Magnetic` | A key button leans toward the mouse. Mouse only. |
| `components/ui/Photo`, `lib/photos.ts` | The photo registry and the one photo component, with honest sample labels. |

Anything bigger (an opening screen, a showcase, a band, a footer moment) is built fresh in the project, from the context.
`app/page.tsx` in the starter is a test bench for these primitives. It is not a design; delete it for a client.

## The files in this skill

- `concept.md`: from the feeling and the client's world to one idea, with how THE COMMUNITY, Fitt Eats and Ameya got theirs.
- `fonts.md`: how to pick a striking face that fits the context, with example pairings.
- `sections.md`: how to plan a page, with examples of thinking (not choices to pick from).
- `motion.md`: easing, timing, scroll-linked versus on-enter, reduce motion, known gotchas.
- `motion-vocabulary.md`: named techniques as the minimum standard of ambition. A floor, not a menu; go beyond it.
- `images.md`: natural photos before the build, image prompts, where photos go, sizes, real versus sample.
- `checklist.md`: what to check before Abhinav sees it, including the freshness check.
- `lessons.md`: what Abhinav liked and rejected, dated.
- `recipes/`: how earlier signature moments were built. Inspiration only.

When Abhinav decides something new about design, add it to the project's `.claude/memory/decisions.md`.
If it applies to every client, add it to `lessons.md` in the starter too.
