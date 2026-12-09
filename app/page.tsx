/*
 * TEST BENCH: REPLACE PER CLIENT. This is not a design and not a layout to start from.
 * It only shows each motion primitive working, one by one, so you can check them after an upgrade.
 * For a client, delete everything here except the footer credit, and build the page fresh from the client's context
 * (.claude/skills/site-design). Keep <BuiltBy /> in the footer's bottom row.
 */
import { BuiltBy } from "@/components/BuiltBy";
import { Magnetic } from "@/components/motion/Magnetic";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import { SITE } from "@/lib/site";

function Bench({ name, note, children }: { name: string; note: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-16" aria-label={name}>
      <h2 className="font-mono text-sm">{name}</h2>
      <p className="mt-1 text-sm text-muted">{note}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main id="main" className="mx-auto max-w-2xl px-5 py-16">
        <h1 className="text-2xl font-semibold">{SITE.name}: starter test bench</h1>
        <p className="mt-2 text-muted">
          Each block below shows one primitive from components/motion or components/ui. Scroll down to trigger them. Not a design.
        </p>

        <Bench name="<Reveal>" note="Fades and lifts in once, when it scrolls into view.">
          <Reveal className="rounded border border-line p-6">This box revealed.</Reveal>
        </Bench>

        <Bench name="<LineReveal>" note="Lines rise from behind a mask, one after another. Watches its outer block.">
          <p className="text-3xl font-semibold">
            <LineReveal lines={["First line rises.", "Second line follows."]} />
          </p>
        </Bench>

        <Bench name="<Magnetic>" note="Leans toward the mouse, springs back. Mouse only; still with reduce motion.">
          <Magnetic>
            <a href={`mailto:${SITE.email}`} className="inline-block rounded border border-ink px-5 py-3">
              Hover me
            </a>
          </Magnetic>
        </Bench>

        <Bench name="<Photo> + <SampleTag>" note="A registry photo filling its frame. Samples carry a tag.">
          <div className="relative aspect-[3/2] overflow-hidden rounded">
            <Photo name="sample" sizes="(min-width: 672px) 672px, 100vw" />
          </div>
        </Bench>

        <p className="border-t border-line py-16 text-sm text-muted">
          Not shown here: SmoothScroll (opt-in; wraps a page) and Intro with IntroState (an optional opener). See components/motion.
        </p>
      </main>

      {/* Every client site keeps the onlydevs credit in its footer's bottom row. Nothing fixed may cover it. */}
      <footer className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-6 text-xs text-muted">
        <span>© {SITE.name}</span>
        <BuiltBy />
      </footer>
    </>
  );
}
