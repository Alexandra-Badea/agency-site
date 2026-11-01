import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Cover } from "@/app/components/Cover";
import { CtaBanner } from "@/app/components/CtaBanner";
import { Cursor } from "@/app/components/Cursor";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { Arrow } from "@/app/components/Icons";
import { Poster } from "@/app/components/Poster";
import { SkipLink } from "@/app/components/SkipLink";
import { Tilt } from "@/app/components/Tilt";
import type { Ink } from "@/lib/content";
import { getCaseStudies, getCaseStudy } from "@/lib/data";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

const inkNames: Record<Ink, string> = {
  pink: "Pink",
  yellow: "Yellow",
  black: "Black",
  blue: "Blue",
  red: "Red",
  orange: "Orange",
  teal: "Teal",
};

export async function generateStaticParams() {
  return (await getCaseStudies()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getCaseStudy((await params).slug);
  if (!found) return {};
  const { study } = found;
  return {
    title: `${study.client}: ${study.title}`,
    description: study.summary,
    openGraph: { title: `${study.client} · Nova Studio`, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const found = await getCaseStudy((await params).slug);
  if (!found) notFound();
  const { study, next, index, total } = found;
  const all = await getCaseStudies();

  const story = [
    { label: "The brief", text: study.challenge },
    { label: "What we did", text: study.approach },
    { label: "What changed", text: study.outcome },
  ].filter((s) => s.text);

  const meta = [
    { label: "Client", value: study.sector ? `${study.client}, ${study.sector.charAt(0).toLowerCase()}${study.sector.slice(1)}` : study.client },
    { label: "Services", value: study.services.join(", ") },
    { label: "Year", value: study.year },
  ].filter((m) => m.value);

  const series = [study.poster.inks, ...(study.poster.series ?? [])].slice(0, 3);
  const words = study.client.split(/\s+/);

  return (
    <>
      <SkipLink />
      <Cursor />
      <Header />
      <main id="main">
        <article>
          <header className="relative overflow-hidden pt-32 md:pt-44" style={{ ["--accent" as string]: study.accent } as React.CSSProperties}>
            <div
              className="pointer-events-none absolute -right-[25vmax] -top-[38vmax] h-[90vmax] w-[90vmax]"
              style={{ background: `radial-gradient(closest-side, color-mix(in oklab, ${study.accent} 26%, transparent), transparent)` }}
              aria-hidden="true"
            />
            <div className="wrap relative">
              <Link href="/#work" className="link-draw fade-in inline-flex items-center gap-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-bone/80 hover:text-lime">
                <Arrow dir="left" /> All work
              </Link>
              <p className="eyebrow fade-in mt-12 md:mt-16" style={{ ["--d" as string]: "80ms" } as React.CSSProperties}>
                Case study {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </p>
              <h1 className="display mt-6 text-[clamp(2.25rem,11vw,11.5rem)] leading-[0.88]">
                {words.map((w, i) => (
                  <span key={i}>
                    <span className="rise">
                      <span style={{ ["--i" as string]: i, ["--d" as string]: "120ms" } as React.CSSProperties}>{w}</span>
                    </span>
                    {i < words.length - 1 ? " " : null}
                  </span>
                ))}
              </h1>
              <div className="fade-in mt-10 grid gap-8 md:mt-14 lg:grid-cols-12" style={{ ["--d" as string]: "450ms" } as React.CSSProperties}>
                <p className="text-[clamp(1.5rem,2.8vw,2.4rem)] font-medium leading-[1.2] tracking-[-0.015em] lg:col-span-7">{study.title}</p>
                <p className="max-w-[46ch] text-[1.05rem] leading-relaxed text-mute lg:col-span-4 lg:col-start-9">{study.summary}</p>
              </div>
              {meta.length > 0 && (
                <dl className="fade-in mt-14 grid border-t border-line sm:grid-cols-3" style={{ ["--d" as string]: "550ms" } as React.CSSProperties}>
                  {meta.map((m, i) => (
                    <div key={m.label} className={`py-6 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0 sm:pl-8" : ""}`}>
                      <dt className="label">{m.label}</dt>
                      <dd className="mt-2 text-[1.05rem] leading-snug">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </header>

          <div className="wrap mt-4">
            <Tilt className="aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:aspect-[16/8]" max={3}>
              <Cover study={study} layout="row" idPrefix="hero" className="sd-parallax h-full w-full" />
            </Tilt>
          </div>

          {story.length > 0 && (
            <div className="wrap py-24 md:py-36">
              {story.map((s, i) => (
                <section key={s.label} className={`grid gap-6 border-t border-line pt-8 lg:grid-cols-12 ${i > 0 ? "mt-16 md:mt-24" : ""}`} aria-labelledby={`story-${i}`}>
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                      <p className="label text-lime">{String(i + 1).padStart(2, "0")}</p>
                      <h2 id={`story-${i}`} className="display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] tracking-[-0.025em]">
                        {s.label}
                      </h2>
                    </div>
                  </div>
                  <p className="sd-up text-[clamp(1.2rem,2vw,1.7rem)] leading-[1.5] text-bone/90 lg:col-span-7 lg:col-start-6">{s.text}</p>
                </section>
              ))}
            </div>
          )}

          {study.results.length > 0 && (
            <section className="border-y border-line bg-coal" aria-labelledby="results-title">
              <div className="wrap py-20 md:py-28">
                <h2 id="results-title" className="eyebrow">
                  The results
                </h2>
                <ul className={`mt-12 grid gap-12 ${study.results.length > 1 ? "md:grid-cols-2" : ""} ${study.results.length > 2 ? "lg:grid-cols-3" : ""}`}>
                  {study.results.map((r) => (
                    <li key={r.label} className="sd-up">
                      <p className="display text-[clamp(4.5rem,12vw,10rem)] leading-[0.85] tracking-[-0.04em] text-lime">{r.value}</p>
                      <p className="mt-5 max-w-[26ch] text-[1.15rem] text-bone/85">{r.label}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {!study.coverImageUrl && (
            <section className="wrap py-24 md:py-32" aria-labelledby="series-title">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 id="series-title" className="display text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.025em]">
                  The poster series
                </h2>
                <p className="max-w-[40ch] text-mute">Printed on the studio&apos;s risograph in two inks, the way every Nova project starts.</p>
              </div>
              <ul className="mt-12 grid gap-6 sm:grid-cols-3">
                {series.map((inks, i) => (
                  <li key={i} className="sd-up">
                    <div
                      className="grid aspect-[4/5] place-items-center bg-card p-[12%]"
                      style={{ backgroundImage: `radial-gradient(80% 70% at 50% 30%, color-mix(in oklab, ${study.accent} 22%, transparent), transparent 70%)` }}
                    >
                      <div className="w-full bg-[#f8f7f3] shadow-[0_30px_60px_-25px_rgb(0_0_0/0.8)]">
                        <Poster id={`series-${study.slug}-${i}`} kind={study.poster.kind} inks={inks} words={study.poster.words} />
                      </div>
                    </div>
                    <p className="label mt-4">
                      {String(i + 1).padStart(2, "0")} · {inkNames[inks[0]]} &amp; {inkNames[inks[1]]}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-16 max-w-[70ch] border-l-2 border-lime pl-6 text-[0.95rem] leading-relaxed text-mute">
                {study.client} is a made-up client, like Nova Studio itself. The brief, the work and the numbers are part of a portfolio piece.
              </p>
            </section>
          )}
        </article>

        {next.slug !== study.slug && (
          <nav aria-label="Next case study" className="border-t border-line">
            <Link href={`/work/${next.slug}`} prefetch={false} className="work-card group block" data-cursor-label="Next">
              <div className="wrap grid items-center gap-10 py-20 md:py-28 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="eyebrow">Next project</p>
                  <p className="display mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[clamp(2.1rem,10vw,8rem)] transition-colors duration-300 group-hover:text-lime">
                    {next.client}
                    <Arrow className="h-[0.5em] w-[0.5em] shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-3" />
                  </p>
                  <p className="mt-5 text-[1.15rem] text-mute">{next.title}</p>
                </div>
                <div className="aspect-[4/3] overflow-hidden lg:col-span-5">
                  <Cover study={next} layout="pair" idPrefix="next" className="h-full w-full transition-transform duration-1000 ease-out-expo group-hover:scale-105" />
                </div>
              </div>
            </Link>
          </nav>
        )}

        <CtaBanner />
      </main>
      <Footer work={all} />
    </>
  );
}
