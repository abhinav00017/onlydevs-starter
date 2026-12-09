/**
 * The honest label on a stand-in photo: "Sample photo". It sits over the photo's corner; the photo's frame must be
 * `relative`. A real photo from the client never carries it.
 */
export function SampleTag({ className = "" }: { className?: string }) {
  return (
    <span
      data-sample-tag=""
      className={`pointer-events-none absolute z-30 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-white backdrop-blur-md ${className}`}
    >
      <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-white" />
      Sample photo
    </span>
  );
}
