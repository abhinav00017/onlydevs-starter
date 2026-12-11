# Images

The photos carry the client's world. Choose them, and how they sit on the page, from the context.

## Natural photos come before the build

No section code until the draft has natural photos that fit the facts (SKILL.md, steps 1 and 6).
Most clients have no usable photos. So image prompts are the normal path, not the exception.

1. **List every image the site needs**, section by section, in `docs/image-prompts.md`. Start it from `docs/image-prompts-template.md`. Give each image a file name, a section, a shape and a status.
2. **The client's real photos first.** Use the good ones. Ask for the originals.
3. **Every image without a real photo gets its own prompt.** Follow the template: one style block for the whole set, then one prompt per image.
4. **Unsplash photos are stand-ins only,** until the generated or real images arrive. Real people in real moments: natural, not posed stock. Labelled as samples. A mood photo of people or a place may stay Unsplash if it fits.
5. **Claude cannot generate images here.** Abhinav runs the prompts in Gemini. Or Claude runs a small script with the Gemini key he puts in `.env.local`. Never read, print or commit that key.
6. **Wait for the product images.** They are AI-made, so they are labelled as samples.

- **Never draw the product in place of a photo.** No line art, no SVG or CSS drawing, no 3D render. Ameya tried drawn and 3D bottles; both looked fake.
- **Never take photos from other sites or from the references.**
- **Pick by eye.** Put the candidates on one contact sheet and compare them. Keep one mood.
- **Check each photo against the facts.** THE COMMUNITY's room holds 30, so photos of big crowds were swapped out.

## The direction comes from the context

Ask, from the context list:

- **What should people see?** Their people, their place, their things. The items on the list that only this client has.
- **Close or wide?** Hands and textures, or rooms and streets. The concept decides.
- **Colour or not?** Pick it with the palette. THE COMMUNITY kept a black and white design with photos in full colour, because people were its colour. That was its choice, not a default.
- **What shape?** Frames can come from the client's world too: a plate is round, a ticket is torn, a window has bars.
- **One mood across the site.** Same light, same warmth. Swap a photo that breaks it.

Placement is part of the design. Invent it per client. Past placements are in `recipes/` as inspiration only.

## Sizes

- Always pass `sizes` to `<Photo>`. Say how wide it shows: `"(min-width: 1024px) 40vw, 90vw"`.
- `preload` only the photos seen first. Everything else lazy-loads.
- Low-resolution client photos (Instagram copies are often 360 px wide) go in small frames only, or they turn soft. Ask for the originals.

## Real photos and sample photos

All photos live in `lib/photos.ts`. Components ask by name: `<Photo name="shopFront" … />`.

- **`client("file.jpg", alt)`:** the client's own photo, saved in `public/images/`. Shown as is. Get written OK before showing identifiable people.
- **`unsplash(id, alt)`:** a free Unsplash sample (images.unsplash.com only, never Unsplash+). It sets the mood until real photos come. Pick real people in real moments from the client's context.
- **Samples are always labelled.** `<Photo>` adds a small "Sample photo" tag. In tiny frames, use `hideSampleTag` and say it once in words nearby.
- **A sample never pretends.** Its alt text and caption describe the picture, not the client. No "our kitchen" under a stock kitchen.
- **AI-made photos** only if Abhinav asks, and always labelled as samples. Images he makes from our `docs/image-prompts.md` count as his ask.
- Plan the swap: list every sample in the decisions log with "replace before launch". Pitch a shoot.

## How the loader works

- `<Photo>` sends Unsplash URLs through `lib/unsplash-loader.ts`. Unsplash resizes on its side, so Next's optimizer is not used for them, and no `remotePatterns` entry is needed.
- Local files (`/images/…`) go through Next's own optimizer.
- Do not set the Unsplash loader as the global `images.loaderFile` in `next.config.ts`. Then every `next/image` goes through it, and local images break. If a project does set a global loader, local images (logos, the `BuiltBy` mark) must use a plain `<img>`. THE COMMUNITY did exactly this.
- For any other remote host (a CMS), add it to `images.remotePatterns` in `next.config.ts`.

## Alt text

- Say what is in the picture, plainly, in one line.
- Decorative copies get `alt=""` and `aria-hidden`.
