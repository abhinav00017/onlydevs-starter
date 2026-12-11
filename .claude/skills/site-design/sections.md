# Sections

There is no menu of ready-made sections. Most sections on a new site should be invented for that client, from its context.
This file is about planning a page. Its examples show a way of thinking. They are not choices to pick from.

## Start from the jobs, not from layouts

List what the page must do for this client. Typical jobs, as examples only:

- Say the concept in the first screen.
- Say what they do, in their words.
- Show who it is for, or what it is for.
- Show proof: real photos, real facts, confirmed numbers. Never invented.
- Let people act: book, call, message, subscribe, visit.

Cut any job this client does not need. Add the jobs its context asks for (a timetable, a menu board, a lineup, a portfolio, a price list).
The page ends wherever the client's main action is best placed. Then the footer, with our credit.

For each job, ask: how would this client's world show it? A gym might show "who it is for" as a class whiteboard. A law firm might show it as an index of matters. The answer is the section.

## The rules for planning

- **Invent the sections.** Most sections on a new site are new. Earlier sites are not a parts bin.
- **Every section moves.** Each gets its own movement, tied to scroll where it fits. One or two are the big signature moments. The first screen is the strongest. Each traces to a context item (SKILL.md, "The freshness rules").
- **Every section fits one screen.** At 375 × 812 and at 1440 × 900, no section is taller than the screen. Only a deliberate pinned or scroll sequence may be taller.
- **Reuse a layout only when it truly fits.** Sometimes is fine; reshape it for this client and name it in the "why" list. Never copy a whole earlier site or its look (SKILL.md, "The freshness rules").
- **Every section earns its place.** It carries a confirmed fact, a feeling from the concept, or an action. Otherwise cut it.
- **Nothing repeats.** Each fact, claim and call to action appears once. The main action may appear more than once if the page is long; decide where with the client's action in mind.
- **Plan the rhythm on purpose.** How sections alternate (light and dark, image and type, loud and quiet) comes from the concept. Write it in the plan.

## Techniques worth knowing

When a moment you invented needs one of these techniques, read the recipe to learn how it was done before. Then build your own.

| Technique | Recipe |
| --- | --- |
| A cover that holds, then leaves, before the page starts | `recipes/curtain-intro.md`, and the optional `Intro` plumbing |
| Things that drift with the mouse at different depths | `recipes/floating-cards.md` |
| Things that fly away or grow as a section scrolls out | `recipes/floating-cards.md`, `recipes/object-hero.md` |
| A tall section that pins while something changes inside | `recipes/pinned-photo-opening.md`, `recipes/scrub-showcase.md` |
| A clip-path that opens, wipes or reveals | `recipes/pinned-photo-opening.md`, `recipes/scrub-showcase.md` |
| A band that moves on its own or with the scroll | `recipes/marquee.md` |
| Text that fills in, word by word or letter by letter | `recipes/word-light.md`, `recipes/rising-name.md` |
| A real number that counts up | `recipes/count-up.md` |
| A grid that fills as you scroll | Fitt Eats' week board, `~/passion-projects/fitt-eats/components/WeekBoard.tsx` (read-only) |

## Always

**Navigation.** People must be able to reach every part of the page and the main action. How the nav looks and behaves is a design choice per site.

**Footer credit.** `<BuiltBy />` in the footer's bottom row. Use `onDark` on a dark footer; it keeps our purple. Nothing fixed may cover it.

**Maps.** If the site shows a map, use the exact coordinates. Never search by business name: it can match another business.

## The plan, written down

Write the plan for yourself before building. It is not for approval. It becomes the "why" list you show with the finished draft:

```
Context: <the client's world, 20 to 30 items>
Concept: <four words or fewer>
Feeling: <what a visitor feels in five seconds>
Signature moments (new for this site):
- <moment> — from <context item>
Type: <faces and roles> — from <context item>
Colour: <palette> — from <context item>
Motion personality: <one line> — from <context item>
Intro: <none, or what and why> — from <context item>
Sections:
1. <job> — <what it shows> — <how it moves> — <fits one screen, or pinned on purpose>
2. ...
Footer with credit.
```
