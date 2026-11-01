import Link from "next/link";
import { Suspense } from "react";

import { spell, type CaseStudy } from "@/lib/content";

import { Cover, type CoverLayout } from "./Cover";
import { Arrow } from "./Icons";
import { Tilt } from "./Tilt";

// The grid repeats every five projects: large, tall, square, landscape, then one across the full width
const slots: { col: string; aspect: string; layout: CoverLayout; offset?: string }[] = [
  { col: "md:col-span-7", aspect: "aspect-[4/5] sm:aspect-[4/3]", layout: "fan" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]", layout: "single", offset: "md:mt-32" },
  { col: "md:col-span-5", aspect: "aspect-[4/5] sm:aspect-square", layout: "pair" },
  { col: "md:col-span-7", aspect: "aspect-[4/5] sm:aspect-[4/3]", layout: "fan", offset: "md:mt-24" },
  { col: "md:col-span-12", aspect: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]", layout: "row" },
];

export function Work({ studies }: { studies: CaseStudy[] }) {
  return (
    <section id="work" className="relative overflow-hidden py-24 md:py-36" aria-labelledby="work-title">
      <p className="ghost sd-drift-left top-10 text-[30vw] md:top-16" data-text="Selected work" aria-hidden="true" />

      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div>
            <p className="eyebrow sd-up">Selected work</p>
            <h2 id="work-title" className="display sd-up mt-6 text-[clamp(2.75rem,7vw,6.5rem)]">
              Projects that
              <br /> define brands.
            </h2>
          </div>
          <div className="sd-up max-w-[30ch] pb-2">
            <p className="text-mute">
              {spell(studies.length)} recent projects for independents in Berlin. Every one started with a poster, printed on our risograph.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-16 md:mt-24 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
          {studies.map((study, i) => {
            const slot = slots[i % slots.length];
            return (
              <li key={study.slug} className={`cv-auto sd-up ${slot.col} ${slot.offset ?? ""}`}>
                <Link href={`/work/${study.slug}`} prefetch={false} className="work-card group block" data-cursor-label="View">
                  <Suspense>
                    <Tilt className={`overflow-hidden ${slot.aspect}`}>
                      <Cover study={study} layout={slot.layout} idPrefix="work" className="h-full w-full transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]" />
                    </Tilt>
                  </Suspense>
                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <p className="label flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: study.accent }} aria-hidden="true" />
                        {[study.services.slice(0, 2).join(" & "), study.year].filter(Boolean).join(" · ")}
                      </p>
                      <h3 className="display mt-3 text-[clamp(1.9rem,3.4vw,3rem)] transition-colors duration-300 group-hover:text-lime">{study.client}</h3>
                      <p className="mt-2 text-mute">{study.title}</p>
                    </div>
                    <span className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line transition-[background-color,border-color,color,transform] duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-night" aria-hidden="true">
                      <Arrow dir="up-right" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
