import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[70svh] max-w-3xl flex-col justify-center gap-6 px-6 py-24 sm:py-32">
      <h1 className="font-display text-5xl sm:text-7xl">Page not found</h1>
      <p className="text-lg text-muted">This page does not exist.</p>
      <Link href="/" className="font-mono text-xs uppercase tracking-[0.2em] underline-offset-4 hover:underline">
        Go home
      </Link>
    </main>
  );
}
