import Link from "next/link";

import type { Hero as HeroContent } from "@/lib/content";

import { RisoLine } from "./RisoText";

/** The pink and yellow inks from the mark, printed big */
function Inks({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true">
      <defs>
        <pattern id="hero-dots" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
          <circle cx={4.5} cy={4.5} r={3.1} fill="#ff48b0" />
        </pattern>
      </defs>
      <circle cx={345} cy={270} r={245} fill="#ffe800" style={{ mixBlendMode: "multiply" }} />
      <g style={{ mixBlendMode: "multiply" }}>
        <circle cx={235} cy={350} r={225} fill="url(#hero-dots)" />
        <circle cx={235} cy={350} r={150} fill="#ff48b0" />
      </g>
    </svg>
  );
}

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink" aria-labelledby="hero-title">
      <Inks className="pointer-events-none absolute -right-[22vw] -top-[8vw] w-[78vw] max-w-none sm:-right-[12vw] sm:w-[62vw] lg:-right-[5vw] lg:-top-[11vw] lg:w-[46vw] 2xl:w-[44rem] 2xl:-right-[4rem] 2xl:-top-[10rem]" />
      <div className="wrap relative pb-12 pt-[min(30vw,9rem)] sm:pt-16 md:pb-16 lg:pt-20 2xl:pt-24">
        <p className="kicker">Design studio · Neukölln, Berlin</p>
        <h1 id="hero-title" className="font-display mt-5 text-[17vw] sm:text-[clamp(2.1rem,10.8vw,11rem)] md:mt-8">
          <RisoLine>{content.headline[0]}</RisoLine>
          <RisoLine>{content.headline[1]}</RisoLine>
        </h1>
        <div className="mt-9 grid gap-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <p className="max-w-[40ch] text-[1.15rem] leading-[1.5] sm:text-[1.3rem]">{content.subheadline}</p>
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <div className="grid w-full gap-3 min-[420px]:flex min-[420px]:w-auto min-[420px]:flex-wrap">
              <Link href="/#work" className="btn">
                See the work
              </Link>
              <Link href="/#contact" className="btn btn-outline bg-paper">
                Start a project
              </Link>
            </div>
            {content.availability && (
              <p className="inline-flex -rotate-2 items-center gap-2 border-2 border-ink bg-yellow px-3 py-1.5 text-[0.78rem] font-bold uppercase tracking-[0.08em] [font-stretch:115%]">
                <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
                {content.availability}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
