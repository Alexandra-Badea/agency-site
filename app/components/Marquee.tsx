"use client";

import { useState } from "react";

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

/** Two bands of words rolling in opposite directions. They stop under the mouse and with the pause button. */
export function Marquee({ top, bottom }: { top: string[]; bottom: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-6 md:py-9" data-paused={paused}>
      <div aria-hidden="true">
        <div className="marquee-row flex w-max" style={{ ["--dur" as string]: "70s" } as React.CSSProperties}>
          <Row words={top} />
        </div>
        <div className="marquee-row mt-2 flex w-max md:mt-4" data-reverse style={{ ["--dur" as string]: "80s" } as React.CSSProperties}>
          <Row words={bottom} outline />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full border border-line bg-night/80 text-bone/70 transition-colors hover:border-lime hover:text-lime motion-reduce:hidden md:bottom-4 md:right-4"
        aria-label={paused ? "Play the moving words" : "Pause the moving words"}
      >
        {paused ? (
          <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true"><path d="M5 3l8 5-8 5z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true"><path d="M4.5 3h2.2v10H4.5zM9.3 3h2.2v10H9.3z" fill="currentColor" /></svg>
        )}
      </button>
    </div>
  );
}
