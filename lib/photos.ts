/**
 * Every photo on the site, in one place. Components ask for a photo by name (<Photo name="heroLeft" />), so swapping
 * a sample for the client's real photo is one line here.
 *
 * Two kinds:
 * - `client`: the client's own photo, in public/images/. Shown as is.
 * - `sample`: a stand-in that sets the mood until real photos arrive (free Unsplash photos, images.unsplash.com only,
 *   never Unsplash+). <Photo> tags these "Sample photo" unless told not to; then say it once, in words, nearby.
 *
 * Alt text says what is in the picture, plainly. A sample's alt never claims it is the client's place, food or people.
 *
 * New project: replace the starter's placeholder below with the client's photos (or labelled samples chosen from the
 * client's context).
 */

export type PhotoEntry = { src: string; alt: string; kind: "client" | "sample" };

/** A free Unsplash photo by its id (the part after "photo-" in the image URL). */
export const unsplash = (id: string, alt: string): PhotoEntry => ({ src: `https://images.unsplash.com/photo-${id}`, alt, kind: "sample" });

/** A photo the client sent, saved in public/images/. Example: `hero: client("hero.jpg", "The shop front at dusk")`. */
export const client = (file: string, alt: string): PhotoEntry => ({ src: `/images/${file}`, alt, kind: "client" });

// One neutral placeholder for the starter's test bench. New project: delete it and add the client's photos.
export const PHOTOS = {
  sample: unsplash("1506905925346-21bda4d32df4", "Mountain peaks above a sea of clouds at sunrise"),
} satisfies Record<string, PhotoEntry>;

export type PhotoKey = keyof typeof PHOTOS;
