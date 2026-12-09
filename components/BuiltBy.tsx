import { BUILT_BY } from "@/lib/site";

/**
 * The onlydevs credit: "Site by" and our logo, linking to onlydevs.co.in. Put it in the footer's bottom row of every
 * client site. Keep it small and quiet; it should never compete with the client's own name.
 *
 * `onDark`: on a dark footer the logo's dark "devs" would vanish, so it uses the on-dark file: white "devs", our purple kept.
 */
export function BuiltBy({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  const logo = onDark ? BUILT_BY.logoOnDark : BUILT_BY.logo;
  return (
    <a
      href={BUILT_BY.url}
      target="_blank"
      rel="noopener"
      aria-label={BUILT_BY.label}
      data-built-by=""
      className={`group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] opacity-70 transition-opacity hover:opacity-100 ${className}`}
    >
      <span aria-hidden>{BUILT_BY.lead}</span>
      {/* A plain img: works with any next/image loader a project sets up (a custom loader may only serve photos). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        className="h-5 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
      />
    </a>
  );
}
