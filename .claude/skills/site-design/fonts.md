# Fonts

Type comes from the client's context, like everything else.
There is no fixed set of roles. The concept decides how many faces the site needs and what each one does.

- **One face can be enough.** A strong family with a wide range of weights can carry a whole site.
- **Two is common:** one for headlines, one for reading.
- **Extra faces need a reason from the concept.** A mono for a timetable or a spec sheet. A serif for a heritage brand.
- **Small uppercase mono labels are optional.** They were part of THE COMMUNITY's look (its eyebrows and counters). Do not add them by habit.
- **An italic serif accent inside headlines is optional.** Also part of THE COMMUNITY's look. Use it only if the context asks for it.

## How to pick

1. Look at the context list. Find the type the client's world already has: their signage, their packaging, their menu board, their documents, their logo.
2. Name the feeling the type must carry, in one or two words, taken from the concept.
3. Pick the main face from that. Set the first-screen headline on a 375-wide phone and look. It must feel like this client and no other.
4. Add a second face only if the reading text needs it.
5. Never reuse another client's main face in the same role. Check `lessons.md` and the sibling repos.
6. Log the choice and the context item it came from in the project's decisions.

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
