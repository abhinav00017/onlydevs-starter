# Lessons

What Abhinav liked and rejected, dated, from the decision logs of THE COMMUNITY (`~/passion-projects/the-community`), Fitt Eats (`~/passion-projects/fitt-eats`) and Ameya Enterprises (`~/passion-projects/ameya-enterprises`).
Newest at the bottom. Add to it when he decides something.

Most of these are lessons about one client's context. They are not rules for the next client.
The rules for every client are in SKILL.md ("The rules that never change").

## 2026-12-07 — THE COMMUNITY (cafe and event space)

- **Liked:** black and white, minimalist, lots of strong animation. A reference site's section flow, but original words.
- **Liked:** the first build: it "came out crazy good".
- **Changed:** photos went from black and white to full colour. The design stayed black and white; photos became the only colour.
- **Rejected:** a custom follow-ring cursor. "make cursor normal". (Made a rule for every client on 9 Dec 2026, below.)
- **Rejected:** hero photo cards on the headline ("looks a bit merged"). The cards moved to the side gutters and one was dropped.
- **Liked:** a small, friendly greeting from the chat bubble after the intro. Short words.
- **Rule since then:** a fixed bubble steps aside so it never covers the footer credit.
- **Liked:** "Site by" plus the onlydevs logo in the footer's bottom row.

## What worked for THE COMMUNITY (its taste, from its context)

These worked because they fit a cafe that is a room for crowds. They are not defaults.
For another client, scale, palette and motion vocabulary come from that client's context.

- **Huge type:** headlines at about 7vw to 15vw, body small and quiet. A loud flyer for a room full of people.
- **Black and white design, photos in full colour:** people were the colour.
- **A moving moment in every section:** about nine scroll-linked moments, one per section, on a quiet black and white base. The big signatures still stood out.
- **Mono uppercase labels and an italic serif accent:** its typographic signature. Not a pattern for others.
- **A map at the end:** a cafe needs people to find the door. Another client's page ends at its own action.
- **Its signatures, named by Abhinav on 8 Dec 2026:** the name curtain with a counter, the corner polaroids, the wide centred headline that shrinks, the horizontal photo-card rail, the round book button. Off limits in recognisable form. (Relaxed 11 Dec 2026: one may come back when it truly fits, reshaped. Never the cafe's whole look.)

### THE COMMUNITY's motion values, for reference only

Its personality was "fast out, long soft landing". These were the starter's placeholders until 9 Dec 2026. Do not reuse them as a default; derive each client's own.

```ts
EASES = { out: [0.22, 1, 0.36, 1], inOut: [0.76, 0, 0.24, 1], count: [0.65, 0, 0.35, 1], settle: [0.16, 1, 0.3, 1] };
DURATION = { fast: 0.45, base: 0.9, slow: 1.1, cover: 0.9 };
STAGGER = { line: 0.09, letter: 0.035, item: 0.12 };
SPRING = {
  magnetic: { stiffness: 220, damping: 16, mass: 0.6 }, // a little bounce
  parallax: { stiffness: 60, damping: 18 }, // slow, heavy card drift
  track: { stiffness: 120, damping: 30, mass: 0.3 },
};
IN_VIEW = { once: true, margin: "0px 0px -10% 0px" };
```

## 2026-12-08 — THE COMMUNITY

- **Liked:** the client's logo only as the favicon, not in the header.

## 2026-12-08 — Fitt Eats (meal subscription)

- **Rejected:** the first build, a generic premium look. "Not crazy good." The AI Studio draft looked better.
- **Rejected:** the dark rebuild. "Too dark."
- **Rejected:** the light restyle. It "looks exactly like the community", and was "too much white, not inspiring".
- **Lesson:** another client's craft can inspire, but its look cannot be reused. (Since 11 Dec 2026, a single move or layout may come back when it truly fits, reshaped.)
- **Liked:** a concept from its own world, "the plate", with its own intro, hero and signature section.
- **What fixed its palette:** mostly light sections with bold black and green bands, blocked by section (about 40% black, 30% green, 30% paper). That was Fitt Eats' answer to "too dark" and "too much white". It is not a general rule.
- **Rule:** no made-up quotes, numbers, ingredient claims or client names. Names only with written OK.
- **Rule:** sample photos are tagged "Sample photo". Real client photos stay where they show the real place.
- **Lesson:** check text contrast on brand colours. White on its mid green failed at 2.7:1; black on it passed.
- **Changed:** no smooth-scroll library at first, then Lenis added in the plate rebuild.
- **Fixed:** on phones the hero's sample photo blew up to fill the screen on scroll. Check scroll-linked growth on small screens.

## 2026-12-09 — the starter (from Abhinav)

- **Asked for:** the same craft for every client, from any business, but never the same site. "Not same, but cool crazy animation and fonts and placements, images and all."
- **Asked for:** "every site must be in its own creativity and crazy good, and have their own creativity by their context."
- **Concern:** a kit of ready-made sections would make every site reuse the old ones. So the starter ships only motion plumbing; past moments are recipes, for learning the technique.
- **Rule for every client:** normal cursor. "yes normal cursor for all."
- **Changed:** the starter's `lib/motion.ts` now holds neutral placeholder values, not THE COMMUNITY's ("do both suggestions too"). Its values are kept above, for reference only.
- **Changed:** kickoff is an interview. Claude asks Abhinav short questions to fill the brief, instead of a form he fills alone.
- **Rule:** Claude asks only about facts and decides all design itself. "u shouldn't be asking every design decision, coz that's where ur creativity comes in ryt?" No plan approval: Claude builds the full draft, then shows it with a "why" list.
- **Changed (2026-12-09):** the later Fitt Eats fixes became checks in `checklist.md`, not design rules.

## 2026-12-11 — Ameya Enterprises (custom-branded water bottles)

The main session ran the skill, then handed the build to a subagent. Abhinav saw half-done builds.

- **Rejected:** a drawn preform-to-bottle hero. "the hero one is not at all natural, looks worst".
- **Rejected:** pink glows and fills from the client's black, pink and white. "u can decrease pink part greatly".
- **Rejected:** a thin serif from the logo for headlines. "wtf is font, u can use attractive, wow font". Then Bricolage Grotesque: "not so cool or modern".
- **Rejected:** a 3D bottle. "if u doing this, this looks shit".
- **Rejected:** the preform blowing idea, from the production process. "bottle blowing up thing, move away from it, plz dont use that".
- **Rejected:** a hero with a photo in a card and the headline below. "the hero page is shit, can we make wow, crazy animations there".
- **Rejected (a friend, Abhinav agreed):** "every section is too big, and it s not fittting into the user screem".
- **Asked for:** "bottles and all should be luxurious and natural". The old AI Studio draft "is lot better looking ... just saying its natural".
- **What worked:** real photos, and images Abhinav made with Gemini from Claude's prompts in `docs/image-prompts.md`. A hero where a water drop falls and fills the headline: "the hero one is fine". Mostly black and white, pink small. Sections cut to about one screen.
- **It took about five rounds.** THE COMMUNITY, designed and built by one session, "came out crazy good" on its first build.

The seven lessons, for every client (Abhinav, 11 Dec 2026: "yes, put all seven in the starter"):

1. The session that runs the kickoff designs and builds the first draft itself. No half-done builds shown.
2. Natural photos come before the build. If none fit, write image prompts and wait. Never draw the product.
3. The headline font must wow on its own. The logo's type is a hint, not the source.
4. The brand colour is an accent, not a flood. The base is strict and quiet.
5. The concept comes from how the customer should feel, not from how the product is made.
6. The first screen must wow, and every section moves.
7. Every section fits one screen on a phone and on a desktop, unless it is a pinned sequence.

## What this adds up to

- Commit to one concept, taken from the client's own world. Half-measures read as "not crazy good".
- Wow first: the first screen, the font, natural photos. Then fit it all to the client.
- The bar is the best sites on the web, not the client's industry.
- Craft is reusable. Signatures and layouts are not.
- Never let anything cover the words or the credit.
- Honesty is not optional, even in a pitch draft.
