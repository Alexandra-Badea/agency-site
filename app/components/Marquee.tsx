function Row({ words, outline }: { words: string[]; outline?: boolean }) {
  return (
    <div className="flex shrink-0 items-center">
      {[...words, ...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`display deco whitespace-nowrap px-6 text-[clamp(2rem,5.5vw,4.75rem)] md:px-10 ${
              outline ? "text-transparent [-webkit-text-stroke:1px_rgb(240_237_232/0.35)]" : "text-bone"
            }`}
            data-text={w}
          />
          <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-lime md:h-5 md:w-5" aria-hidden="true">
            <path d="M10 0l2.6 7.4L20 10l-7.4 2.6L10 20l-2.6-7.4L0 10l7.4-2.6z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Two bands of words that slide in opposite directions as you scroll past */
export function Marquee({ top, bottom }: { top: string[]; bottom: string[] }) {
  return (
    <div className="relative overflow-hidden border-y border-line py-6 md:py-9" aria-hidden="true">
      <div className="sd-drift-left flex w-max">
        <Row words={top} />
      </div>
      <div className="sd-drift-right mt-2 flex w-max md:mt-4">
        <Row words={bottom} outline />
      </div>
    </div>
  );
}
