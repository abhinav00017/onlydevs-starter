import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-24 sm:py-32">
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="text-lg text-muted">This page does not exist.</p>
      <Link href="/" className="font-semibold text-brand underline-offset-4 hover:underline">
        Go home
      </Link>
    </section>
  );
}
