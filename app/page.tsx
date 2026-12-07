import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-24 sm:py-32">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand">Starter</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{SITE.name}</h1>
      <p className="text-lg text-muted">{SITE.tagline}</p>
    </section>
  );
}
