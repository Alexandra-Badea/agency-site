import Link from "next/link";

import { spell, type CaseStudy } from "@/lib/content";

import { Poster } from "./Poster";

function Cover({ study, i }: { study: CaseStudy; i: number }) {
  if (study.coverImageUrl) {
    return (
      // A cover uploaded in Sanity, cropped to the same shape as the drawn posters
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${study.coverImageUrl}?w=900&h=1125&fit=crop&auto=format`}
        alt={study.coverImageAlt ?? ""}
        width={900}
        height={1125}
        loading={i < 2 ? "eager" : "lazy"}
        className="block aspect-[4/5] h-auto w-full object-cover"
      />
    );
  }
  return <Poster id={`work-${study.slug}`} kind={study.poster.kind} inks={study.poster.inks} words={study.poster.words} />;
}

// On two columns every second card sits lower; on three columns the middle one does
const offsets = (i: number) =>
  [i % 2 === 1 ? "md:translate-y-24" : "", i % 3 === 1 ? "xl:translate-y-24" : "xl:translate-y-0"].join(" ");

export function Work({ studies }: { studies: CaseStudy[] }) {
  const count = spell(studies.length);
  return (
    <section id="work" className="border-b-2 border-ink" aria-labelledby="work-title">
      <div className="wrap py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <p className="kicker">Selected work</p>
            <h2 id="work-title" className="font-display mt-4 text-[clamp(2.75rem,8vw,6.5rem)]">
              {count} clients.
              <br /> {count} posters.
            </h2>
          </div>
          <p className="max-w-[36ch] text-[1.1rem] text-ink-soft">
            Every project starts with a poster, printed in two inks on our risograph before anything goes on a screen.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2 md:pb-24 lg:gap-x-12 xl:grid-cols-3">
          {studies.map((study, i) => (
            <li key={study.slug} className={offsets(i)}>
              <Link href={`/work/${study.slug}`} className="poster-card group block">
                <div className="overflow-hidden border-2 border-ink bg-sheet">
                  <Cover study={study} i={i} />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[clamp(2.2rem,4.2vw,3.25rem)] decoration-pink decoration-[0.07em] underline-offset-[0.1em] group-hover:underline">
                    {study.client}
                  </h3>
                  {study.year && <span className="kicker shrink-0 before:hidden">{study.year}</span>}
                </div>
                <p className="mt-2 text-[1.15rem] font-semibold leading-snug">{study.title}</p>
                <p className="mt-2 text-[0.95rem] text-ink-soft">
                  {[study.sector, study.services.join(", ")].filter(Boolean).join(" · ")}
                </p>
              </Link>
            </li>
          ))}
          <li className={offsets(studies.length)}>
            <Link
              href="/#contact"
              className="group flex aspect-[4/5] flex-col justify-between border-2 border-dashed border-ink p-6 transition-colors hover:bg-yellow sm:p-8"
            >
              <span className="kicker">Poster {String(studies.length + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(3rem,7vw,5.5rem)]">
                Yours
                <br />
                next?
              </span>
              <span className="flex items-center justify-between gap-4 text-[1.05rem] font-semibold">
                Tell us what you&apos;re making
                <span aria-hidden="true" className="text-2xl transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
