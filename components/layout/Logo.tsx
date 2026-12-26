/**
 * Typographic wordmark with a simple monogram. Replace with the firm's
 * official logo file when available (e.g. an <Image> from /public/logo.svg).
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className={`relative flex h-11 w-11 items-center justify-center border ${
          light ? "border-gold/60 text-white" : "border-charcoal/80 text-charcoal"
        }`}
        aria-hidden="true"
      >
        <span className="font-serif text-xl leading-none font-medium">LA</span>
        <span className="absolute -right-1 -bottom-1 h-2.5 w-2.5 bg-gold" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[19px] font-medium tracking-tight ${
            light ? "text-white" : "text-charcoal"
          }`}
        >
          Laxmi Associates
        </span>
        <span
          className={`mt-1.5 text-[9.5px] font-medium uppercase tracking-[0.3em] ${
            light ? "text-sand/70" : "text-stone"
          }`}
        >
          &amp; Consultants
        </span>
      </span>
    </span>
  );
}
