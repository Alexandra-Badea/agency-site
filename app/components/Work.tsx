import Link from "next/link";
import { Suspense } from "react";

import { spell, type CaseStudy } from "@/lib/content";

import { Cover } from "./Cover";
import { Arrow } from "./Icons";
import { Tilt } from "./Tilt";

/** Each project the same way: the problem, what we made, and what happened (or that nothing has yet) */
export function Work({ studies }: { studies: CaseStudy[] }) {
  return (
    <section id="work" className="relative overflow-hidden py-24 md:py-36" aria-labelledby="work-title">
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div>
            <p className="eyebrow sd-up">Work</p>
            <h2 id="work-title" className="display sd-up mt-6 text-[clamp(2.75rem,7vw,6.5rem)]">
              {spell(studies.length)} projects.
            </h2>
          </div>
          <p className="sd-up max-w-[32ch] pb-2 text-mute">
            The ones we&apos;d show you if you came round. Each started as a poster on the riso.
          </p>
        </div>

        <ol className="mt-16 grid gap-24 md:mt-24 md:gap-32">
          {studies.map((study, i) => {
            const facts = [
              { label: "The problem", text: study.problem },
              { label: "What we made", text: study.made },
              { label: "The result", text: study.result || "Nothing to report yet." },
            ];
            return (
              <li key={study.slug} className="sd-up grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <Link
                  href={`/work/${study.slug}`}
                  prefetch={false}
                  className={`work-card group block lg:col-span-7 ${i % 2 === 1 ? "lg:order-2 lg:col-start-6" : ""}`}
                  data-cursor-label="View"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Suspense>
                    <Tilt className="aspect-[4/5] overflow-hidden sm:aspect-[4/3]">
                      <Cover study={study} layout={i % 2 ? "pair" : "fan"} idPrefix="work" className="h-full w-full transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]" />
                    </Tilt>
                  </Suspense>
                </Link>
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1 lg:col-start-1" : ""}`}>
                  <p className="label flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: study.accent }} aria-hidden="true" />
                    {[study.services.join(" & "), study.year].filter(Boolean).join(" · ")}
                  </p>
                  <h3 className="display mt-3 text-[clamp(2rem,3.6vw,3.25rem)]">{study.client}</h3>
                  <p className="mt-2 text-mute">{study.sector}</p>
                  <dl className="mt-8 border-t border-line">
                    {facts.map((f) => (
                      <div key={f.label} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                        <dt className="label pt-1">{f.label}</dt>
                        <dd className={`leading-relaxed ${f.label === "The result" && !study.result ? "text-mute" : "text-bone/90"}`}>{f.text}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link href={`/work/${study.slug}`} prefetch={false} className="link-draw mt-7 inline-flex items-center gap-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] hover:text-lime">
                    Read the case study <Arrow />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
