# Fonts

The headline face must wow first. It must be attractive, modern and striking on its own.
Then it must fit the client's context. There is no fixed set of roles. The concept decides how many faces the site needs and what each one does.

- **One face can be enough.** A strong family with a wide range of weights can carry a whole site.
- **Two is common:** one for headlines, one for reading.
- **Extra faces need a reason from the concept.** A mono for a timetable or a spec sheet. A serif for a heritage brand.
- **Small uppercase mono labels are optional.** They were part of THE COMMUNITY's look (its eyebrows and counters). Do not add them by habit.
- **An italic serif accent inside headlines is optional.** Also part of THE COMMUNITY's look. Use it only if the context asks for it.

## How to pick

1. Name the feeling the type must carry, in one or two words, taken from the concept.
2. Find faces that are attractive, modern and striking on their own, and carry that feeling. Look wide, beyond the examples below.
3. Look at the client's own type (signage, packaging, menu board, logo) as a hint only. It can nudge a width, a weight or a mood. It is never the source. Do not set headlines in the logo's face by default.
4. Pick the main face. Set the first-screen headline on a 375-wide phone and look. It must wow on its own and feel like this client. If it only looks fine, pick again.
5. Add a second face only if the reading text needs it.
6. Never reuse another client's main face in the same role. Check `lessons.md` and the sibling repos.
7. Log the choice and the context item it came from in the project's decisions.

The pairings below are examples. Going beyond this list is expected. Google Fonts has far more than this.

## Wiring

All faces load through `next/font/google` (or `next/font/local` for a client's own font) in `app/layout.tsx`.
Four slots exist as plumbing. Use only the slots the concept needs:

| Slot variable | Used by | Falls back to |
| --- | --- | --- |
| `--font-sans-face` | Tailwind `font-sans` (the body) | the system face |
| `--font-display-face` | the `font-display` utility | the sans slot |
| `--font-mono-face` | Tailwind `font-mono` | the system mono |
| `--font-serif-face` | Tailwind `font-serif` | the system serif |

The display face's character is tuned in `app/globals.css`: `--display-weight`, `--display-tracking`, `--display-leading`, `--display-stretch`.
The starter loads only Geist, as a neutral placeholder.

## Example pairings

Every name, weight and axis below exists in this Next.js version's Google font list.
Checked against `node_modules/next/dist/compiled/@next/font/dist/google/font-data.json` and typechecked with `next/font/google`, 9 Dec 2026.
"Used on" means it shipped on a live client site. The others have not been used on a real client.

**THE COMMUNITY (cafe and event space). Used.**
**Archivo** with `axes: ["wdth"]` at 125% stretch, weight 800, tracking -0.04em, leading 0.88, for headlines and text.
**Geist Mono** for labels and counters. **Instrument Serif** italic (`weight: "400"`, `style: ["normal", "italic"]`) for a few words.
Why: a loud flyer for a room full of crowds.

**Fitt Eats, final build (meal subscription). Used.**
**Bricolage Grotesque** with `axes: ["opsz"]`, weight 800, for headlines. **Geist** for text. **Geist Mono** for labels.
Why: blunt and chunky like its logo; a food brand that means business.

**Fitt Eats, first build. Used, then rejected as a whole build.**
**Cormorant Garamond**, **Plus Jakarta Sans** and **JetBrains Mono**. The decision log lists the three faces but not their roles.
The build was "not crazy good". The fonts were not named as the cause, but a light serif needs big sizes and strong motion to hold a page.

**Ameya Enterprises (custom-branded water bottles). Two faces rejected, then Unbounded.**
First, a thin high-contrast serif taken from the client's logo: "wtf is font, u can use attractive, wow font".
Then **Bricolage Grotesque** with **Manrope**: "not so cool or modern".
Then **Unbounded** (wide, rounded, heavy) for headlines, with **Geist**. No later complaint about the font is logged.
Lesson: the logo's face is a hint, not the headline face. Bricolage is also Fitt Eats' face, so it broke step 6.

**Examples not yet used on a client:**

- Sharp, technical: **Space Grotesk** with **Inter**. Add **JetBrains Mono** only for specs or code.
- Warm, soft, handmade: **Fraunces** with `axes: ["SOFT", "WONK", "opsz"]` (try SOFT 100), with **DM Sans**.
- Fashion, high contrast: **Bodoni Moda** with `axes: ["opsz"]`, with **Manrope**.
- Condensed, sporty: **Anton** (`weight: "400"` only), with **Barlow** (not variable; pass `weight`).
- Playful, odd: **Syne** or **Unbounded**, with **Outfit**.
- Neutral, quiet: **Inter Tight** alone, across weights.

## Gotchas

- A face that is not variable needs `weight` (and `style` for italics). `next/font` fails the build without it.
- Extra axes (`wdth`, `opsz`, `SOFT`) load only if listed in `axes`. Without `wdth`, Archivo cannot stretch.
- Look at the digits with the client's real numbers (prices, counts, times). Some display faces use old-style figures, so "11" can read as "II". If so, set `font-variant-numeric: lining-nums` on those numbers.
- Every face is a download. Fewer faces load faster.
