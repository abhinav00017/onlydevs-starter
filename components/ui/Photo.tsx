"use client";

import Image from "next/image";
import { SampleTag } from "@/components/ui/SampleTag";
import { PHOTOS, type PhotoKey } from "@/lib/photos";
import unsplashLoader from "@/lib/unsplash-loader";

/**
 * A photo from lib/photos.ts, in full colour, filling its parent. The parent sets the size and must be `relative`
 * (and usually `overflow-hidden`).
 *
 * - `sizes` is required: say how wide it shows, for example "(min-width: 1024px) 40vw, 90vw".
 * - `preload` only for the one or two photos seen first (the hero). Next 16 replaced `priority` with `preload`.
 * - Unsplash samples use the Unsplash loader; local files use Next's own optimizer.
 * - Samples carry a small "Sample photo" tag. `hideSampleTag` drops it (tiny frames); then label samples in words nearby.
 */
export function Photo({
  name,
  sizes,
  className = "",
  preload = false,
  hideSampleTag = false,
}: {
  name: PhotoKey;
  sizes: string;
  className?: string;
  preload?: boolean;
  hideSampleTag?: boolean;
}) {
  const photo = PHOTOS[name];
  const remote = photo.src.startsWith("https://images.unsplash.com/");
  return (
    <>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        loader={remote ? unsplashLoader : undefined}
        className={`object-cover ${className}`}
      />
      {photo.kind === "sample" && !hideSampleTag && <SampleTag className="bottom-3 left-3" />}
    </>
  );
}
