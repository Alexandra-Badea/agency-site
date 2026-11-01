import { AnchorLink } from "./AnchorLink";
import { Suspense } from "react";

import type { About, CaseStudy, Hero as HeroContent } from "@/lib/content";

import { Badge } from "./Badge";
import { HeroDeck } from "./HeroDeck";
import { Arrow } from "./Icons";
import { Poster } from "./Poster";

/** Splits a headline into words that rise in one after another; the accent word is lime */
function Headline({ text, accent }: { text: string; accent: string }) {
  const words = text.split(/\s+/);
  const accentKey = accent.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return (
    <>
      {words.map((word, i) => {
        const isAccent = accentKey && word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") === accentKey;
        return (
          <span key={i}>
            <span className="rise">
              <span className={isAccent ? "text-lime" : undefined} style={{ ["--i" as string]: i, ["--d" as string]: "60ms" } as React.CSSProperties}>
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </>
  );
}

export function Hero({ content, studies, facts }: { content: HeroContent; studies: CaseStudy[]; facts: About["facts"] }) {
  const stats = [{ value: String(studies.length).padStart(2, "0"), label: "Selected projects" }, ...facts.slice(0, 3).map((f) => ({ value: f.value, label: f.label }))];

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-36" aria-labelledby="hero-title">
      {/* A grid that fades out towards the edges, and the lime glow it sits in */}
      <div className="hairline-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_70%_at_70%_30%,black,transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-[22vmax] -top-[34vmax] h-[95vmax] w-[95vmax] bg-[radial-gradient(closest-side,rgb(200_255_0/0.07),transparent)]" aria-hidden="true" />
      <p className="label pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 text-lime/50 [writing-mode:vertical-rl] 2xl:block" aria-hidden="true">
        Berlin · 52°N
      </p>

      <div className="wrap relative grid flex-1 grid-cols-[minmax(0,1fr)] items-center gap-14 pb-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.75fr)] lg:gap-16 xl:gap-24">
        <div className="sd-hero-out">
          <p className="eyebrow fade-in" style={{ ["--d" as string]: "50ms" } as React.CSSProperties}>
            Creative studio · Est. 2025
          </p>
          <h1 id="hero-title" className="display mt-7 text-[clamp(2.6rem,11.5vw,5.5rem)] sm:text-[clamp(3.5rem,9vw,7rem)] lg:text-[clamp(4rem,7.4vw,8.75rem)] md:mt-9">
            <Headline text={content.headline} accent={content.accent} />
          </h1>
          <div className="fade-in mt-10 flex flex-col gap-8 md:mt-12" style={{ ["--d" as string]: "750ms" } as React.CSSProperties}>
            <p className="max-w-[34ch] text-[1.05rem] leading-relaxed text-mute md:text-[1.15rem]">{content.subheadline}</p>
            <div className="grid gap-3 min-[460px]:flex min-[460px]:flex-wrap">
              <AnchorLink href="/#work" className="btn btn-lime">
                View work <Arrow dir="down" />
              </AnchorLink>
              <AnchorLink href="/#contact" className="btn btn-line">
                Start a project
              </AnchorLink>
            </div>
          </div>
        </div>

        <div className="fade-in relative mx-auto w-full max-w-[22rem] pt-10 sm:max-w-[24rem] lg:mx-0 lg:max-w-none lg:pt-0" style={{ ["--d" as string]: "450ms" } as React.CSSProperties}>
          <Suspense>
            <HeroDeck
              items={studies.map((s) => ({
              slug: s.slug,
              client: s.client,
              services: s.services,
              accent: s.accent,
                poster: <Poster id={`deck-${s.slug}`} kind={s.poster.kind} inks={s.poster.inks} words={s.poster.words} />,
              }))}
            />
          </Suspense>
          {content.availability && (
            <Badge text={content.availability} className="absolute -left-6 top-4 z-[70] w-28 sm:-left-14 sm:w-32 lg:-left-16 lg:-top-6 xl:w-36" />
          )}
        </div>
      </div>

      <div className="wrap relative">
        <dl className="grid grid-cols-2 border-t border-line md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col py-6 md:py-8 ${i % 2 === 1 ? "pl-5 md:pl-8" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""}`}>
              <dt className="label order-2 mt-2 block">{s.label}</dt>
              <dd className="display -order-1 text-[clamp(1.6rem,3vw,2.5rem)] tracking-[-0.02em]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
