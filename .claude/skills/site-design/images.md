# Images

The photos carry the client's world. Choose them, and how they sit on the page, from the context.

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
- **`unsplash(id, alt)`:** a free Unsplash sample (images.unsplash.com only, never Unsplash+). It sets the mood until real photos come. Pick samples from the client's context.
- **Samples are always labelled.** `<Photo>` adds a small "Sample photo" tag. In tiny frames, use `hideSampleTag` and say it once in words nearby.
- **A sample never pretends.** Its alt text and caption describe the picture, not the client. No "our kitchen" under a stock kitchen.
- **AI-made photos** only if Abhinav asks, and always labelled as samples.
- Plan the swap: list every sample in the decisions log with "replace before launch". Pitch a shoot.

## How the loader works

- `<Photo>` sends Unsplash URLs through `lib/unsplash-loader.ts`. Unsplash resizes on its side, so Next's optimizer is not used for them, and no `remotePatterns` entry is needed.
- Local files (`/images/…`) go through Next's own optimizer.
- Do not set the Unsplash loader as the global `images.loaderFile` in `next.config.ts`. Then every `next/image` goes through it, and local images break. If a project does set a global loader, local images (logos, the `BuiltBy` mark) must use a plain `<img>`. THE COMMUNITY did exactly this.
- For any other remote host (a CMS), add it to `images.remotePatterns` in `next.config.ts`.

## Alt text

- Say what is in the picture, plainly, in one line.
- Decorative copies get `alt=""` and `aria-hidden`.
