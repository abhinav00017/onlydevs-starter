---
name: decisions
description: Every product and tech decision for this project, dated. Append, never rewrite.
metadata:
  type: project
---

# Decisions

Newest at the bottom. One dated heading per day. Say who decided.

## YYYY-MM-DD (project start)

- Started from the onlydevs-starter template: Next.js 16.4, React 19.3, Tailwind v4, Neon, Vitest, Vercel.
- FILL IN: the client, the repo URL, and where it is cloned.

## 2026-12-08 (from Abhinav)

- Our brand on every client site ("also add in starter how we put our brand"): `components/BuiltBy.tsx` renders "Site by" and the onlydevs logo (public/brand/onlydevs-wordmark.png), linking to https://onlydevs.co.in. It goes small in the footer's bottom row; `onDark` turns the logo white for dark footers. The facts live in `BUILT_BY` in lib/site.ts. Taken from THE COMMUNITY site, where Abhinav picked it.
- Tests now unmount after each test (tests/setup.ts), so a page can be rendered in more than one test.

## 2026-12-09 (from Abhinav)

- Design playbook in the starter. Abhinav: "The design u have given me for community is so good, so I want it in this way, not exact animations and all, like this for other clients from different business domains too ... not same, but cool crazy animation and fonts and placements, images and all." He likes Fitt Eats' design too.
- Every site gets its own ideas from its own context. Abhinav: "every site must be in its own creativity and crazy good, and have their own creativity by their context."
- No ready-made sections in the starter. Abhinav worried a kit of sections would make every site reuse the old ones and kill creativity. So `components/motion/` holds only motion plumbing: SmoothScroll (opt-in), IntroState and an optional Intro shell (no site gets a loader by default), Reveal and LineReveal, Magnetic, MotionProvider. Plus `components/ui/Photo.tsx`, `SampleTag.tsx`, `lib/photos.ts`, `lib/unsplash-loader.ts` and `lib/motion.ts`.
- Past signature moments (THE COMMUNITY's curtain intro, floating cards, pinned photo opening, moving band, words lighting up, count-up, rising footer name; Fitt Eats' object hero; a scroll-scrubbed showcase from the Fitt Eats idea) are written up as recipes in `.claude/skills/site-design/recipes/`. Inspiration only, for learning the technique: build a fresh version per client, never copy as is.
- The playbook is a project skill, `.claude/skills/site-design/`. Context first: list the client's world before any design choice. Every signature moment must trace to an item on that list and differ from earlier clients (a freshness check in checklist.md). Fonts, colours, type scale, layout, images and motion personality all come from the context. CLAUDE.md's Style section points to it.
- Starter values are neutral placeholders, not THE COMMUNITY's look: colours near-black on off-white, one font (Geist), and `lib/motion.ts` holding THE COMMUNITY's motion values marked "replace per client".
- `app/page.tsx` is a plain test bench for the primitives, not a design. Delete it for a client; keep the footer credit.
- Normal cursor for every client (Abhinav: "yes normal cursor for all"). No custom cursors.
- Library added: `lenis` 1.3.30, for the opt-in `SmoothScroll` (both THE COMMUNITY and Fitt Eats use it).
- A brief template for each client: `docs/brief-template.md`.
- Tests for the primitives: `tests/kit.test.tsx` and `tests/reduced-motion.test.tsx`.
- Neutral motion values (from Abhinav: "do both suggestions too", "ok do it"). `lib/motion.ts` now holds plain, neutral placeholders: CSS ease-out, ease-in-out, linear and ease curves; durations 0.25 / 0.5 / 0.7 / 0.6 s; staggers 0.08 / 0.03 / 0.1 s; springs with no bounce; reveals fire when a fifth is in view. Same exported names. THE COMMUNITY's actual values moved to `.claude/skills/site-design/lessons.md`, "THE COMMUNITY's motion values, for reference only". This replaces the line above that kept the cafe's values as placeholders.
- Kickoff is an interview (same request). Claude asks Abhinav short questions, a few at a time, in plain English, to fill `docs/brief-template.md`, writes `docs/brief.md`, and gets his OK on the facts before the concept step. Unknowns are written "not known yet", never guessed. The template keeps its fill-in-by-hand form and gains an "Interview questions" section.
- Claude asks only about facts and decides all design itself. Abhinav: "u shouldn't be asking every design decision, coz that's where ur creativity comes in ryt?" Claude asks about the business, the client's world, confirmed facts, real photos, must-haves, hard no's and budget. Claude decides the concept, signature moments, fonts, colours, type scale, layout, sections, image placement, motion personality and whether there is an intro, and never asks Abhinav to pick between design options. The interview asks no "which fonts / colours / vibe" questions beyond what the client has already fixed (logo, brand colours, things to avoid). There is no plan-approval step: Claude builds the full draft and shows it locally with a short "why" list (each big choice and the context item it came from). His feedback goes into decisions, and into lessons.md if it applies to every client. THE COMMUNITY's signatures are simply off limits for other clients; no need to ask.
- 2026-12-09: our credit keeps our purple on dark footers (Abhinav). `<BuiltBy onDark />` now shows `public/brand/onlydevs-wordmark-ondark.png` (purple "only" and dot, white "devs"), from `BUILT_BY.logoOnDark`. No invert filter. This replaces the white logo from 2026-12-08.
- 2026-12-09: Nine guardrails from Fitt Eats added as checks, not design rules (Abhinav): reduce motion never hides text or sample tags; growth tuned by measured size and checked at 5+ phone scroll points; maps by exact coordinates; contact numbers checked against other client repos; `// CONFIRM:` markers; client repos private; favicon at kickoff; browser checks by the main session after the intro; our purple on dark footers. Recipes and Fitt Eats design moves were left out on purpose, to keep each site free.

## 2026-12-11 (from Abhinav)

- Seven design lessons from Ameya Enterprises, set against THE COMMUNITY, go into the site-design skill. Abhinav: "yes, put all seven in the starter".
  1. The session that runs the kickoff writes the concept and builds the full first draft itself. No subagent designs or builds it. A deliberate exception to Abhinav's global "subagents build" rule, for client site design. Subagents may take side jobs and later small fixes. Abhinav never sees a half-done build; his feedback is batched into the next round.
  2. Natural photos come before any section code: the client's real photos, else free Unsplash photos of real people in real moments. If none fit the product, Claude writes prompts to `docs/image-prompts.md` and waits for the images. Never draw, line-art or 3D-render the product. Photos are picked by eye and checked against the facts.
  3. The headline face must wow on its own: attractive, modern, striking. The client's own type is a hint, never the source.
  4. The brand colour is an accent, not a flood. The base is strict and quiet. The logo and colours stay facts; how much colour the site uses is design.
  5. The concept comes from how the customer should feel in five seconds, not from how the product is made.
  6. The first screen must wow, and every section moves, tied to scroll where it fits. One or two moments are the big signatures. Reduce motion still means no animation.
  7. Every section fits one screen at 375 × 812 and 1440 × 900, unless it is a deliberate pinned or scroll sequence.
- Added to lesson 2 (Abhinav: "yes, add it to the agent's work"). Most clients have no usable photos, so image prompts are the normal path. At kickoff Claude lists every image the site needs, section by section, in `docs/image-prompts.md`. Every image without a real client photo gets its own prompt. Unsplash photos of real people are stand-ins only, labelled, until the images arrive; mood photos may stay Unsplash if they fit. Claude cannot generate images here: Abhinav runs the prompts in Gemini, or Claude runs a small script with the Gemini key he puts in `.env.local`, never read, printed or committed. The structure is a template, `docs/image-prompts-template.md`, modelled on Ameya's file: image list, how to use, style block, the prompts, tricks.
- Changed files: SKILL.md, concept.md, fonts.md, images.md, sections.md, motion.md, checklist.md, lessons.md (an Ameya entry), CLAUDE.md, README.md, docs/brief-template.md, and the new docs/image-prompts-template.md.
- Three more additions (Abhinav: "Yes, add all three"). He does not want sites that look like the client's industry: "i dont want industry repeated, normal, no animations shit".
  - A motion vocabulary, `.claude/skills/site-design/motion-vocabulary.md`: named techniques as the minimum standard of ambition, not a menu and not the full set ("dont just limit to these plese? and many will be there ryt?"). Every section uses at least one technique; the first screen two or three. Every site invents at least one move not on the list, and shares at most two with the last client. Techniques are reshaped through each client's world; signature moments are still invented per client.
  - No references, or a thin client world. Given references are opened, run and audited. With none, Claude finds 3-5 industry sites as an avoid list and 3-5 crazy-good sites from any industry with the same feeling. The bar is the best sites on the web, not the client's competitors. A thin world is dug into (Instagram, reviews, Maps photos, more fact questions) for 15-20 real details; only confirmed facts go on the site. In `concept.md`, pointed to from SKILL.md step 1.
  - The kickoff prompt: README step 4 now holds a fill-in prompt to paste into a new Claude session in the project folder.
- Reuse is relaxed (Abhinav, on "Never reuse moves or layouts from earlier client sites": "u can some times, not like never"). A move or layout from an earlier client site may come back sometimes, when it truly fits this client. It is reshaped (content, photos, type, timing), never dropped in unchanged, and named in the "why" list with why it fits. Never copy a whole earlier site or its look. Most of each site is still invented from the client's world, and every site invents at least one move of its own. The freshness table stays, with this pass rule. The "at most two shared techniques" cap became "most moves are new for this site".
