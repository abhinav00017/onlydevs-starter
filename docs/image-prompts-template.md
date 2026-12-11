# Image prompts

<!-- Copy to `docs/image-prompts.md` at kickoff. Replace every <placeholder>, then delete this comment. -->

Every image the site needs, and a prompt for each one we must generate.
Generated images go on the site tagged "Sample photo" until real photos replace them.

## Image list

Every image on the site, section by section. Keep the status current.

Status is one of: **real photo**, **Unsplash stand-in**, **to generate**, **received**.

| # | File name | Section | Shape | Status |
| --- | --- | --- | --- | --- |
| 1 | `<file-name>.jpg` | <section> | 4:5 portrait | to generate |
| 2 | `<file-name>.jpg` | <section> | 16:9 landscape | Unsplash stand-in |
| 3 | `<file-name>.jpg` | <section> | 3:4 portrait | real photo |

## How to use

- Paste one prompt per image into Gemini.
- Add the style block below to the end of every prompt.
- Make 2 or 3 of each, and send the best.
- Save each image with the file name given.
- If label or sign text comes out garbled, ask again with "make the text sharp and spelled exactly".
- If the product comes out wrong (wrong material, shape or size), add one plain sentence saying what it must be.

## Style block (add to every prompt)

> Photorealistic photograph, shot on a full-frame camera with a <lens, for example 85mm> lens, <depth of field>, <light: natural, warm, studio…>, <mood, from the concept's feeling>. The <product> is <exactly what it looks like: size, material, colour, cap or finish, label>. No other brand names or logos anywhere. No people's faces in focus <unless the image needs them>. Clean, uncluttered composition.

One style block makes every image look like one shoot.

## The prompts

1. **`<file-name>.jpg`** (<shape>) <for "<section>", only if it matters>
   <The scene in 2 or 3 lines: the place, the props, the light, and any label text.>

2. **`<file-name>.jpg`** (<shape>)
   <The scene.>

## Tricks, where they fit

- **Blank labels and surfaces.** Ask for "a plain blank label with no text". The site adds the real logo or the visitor's text, so it stays exact.
- **Matching pairs.** For a smooth swap, ask for "exactly the same shot, angle, light and background as <n>, but <one change>".
- **Made-up names on sample labels.** Never a real client's name or logo.
- **New batches.** Add them below under a dated heading, for example "## New: <what> (added <date>)". Add them to the image list too.
