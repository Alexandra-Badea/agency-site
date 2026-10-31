import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { Poster } from "@/app/components/Poster";
import { RisoLine } from "@/app/components/RisoText";
import { SkipLink } from "@/app/components/SkipLink";
import type { CaseStudy } from "@/lib/content";
import { getCaseStudies, getCaseStudy } from "@/lib/data";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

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

function Cover({ study, id, className = "" }: { study: CaseStudy; id: string; className?: string }) {
  if (study.coverImageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${study.coverImageUrl}?w=1000&h=1250&fit=crop&auto=format`}
        alt={study.coverImageAlt ?? ""}
        width={1000}
        height={1250}
        className={`block aspect-[4/5] h-auto w-full object-cover ${className}`}
      />
    );
  }
  return <Poster id={id} kind={study.poster.kind} inks={study.poster.inks} words={study.poster.words} className={className} />;
}

export default async function CaseStudyPage({ params }: Props) {
  const found = await getCaseStudy((await params).slug);
  if (!found) notFound();
  const { study, next, index, total } = found;

  const story = [
    { label: "The brief", text: study.challenge },
    { label: "What we did", text: study.approach },
    { label: "What changed", text: study.outcome },
  ].filter((s) => s.text);

  const meta = [
    { label: "Client", value: study.sector ? `${study.client}, ${study.sector.charAt(0).toLowerCase()}${study.sector.slice(1)}` : study.client },
    { label: "What we did", value: study.services.join(", ") },
    { label: "Year", value: study.year },
  ].filter((m) => m.value);

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <article>
          <header className="border-b-2 border-ink">
            <div className="wrap grid gap-10 pb-12 pt-8 md:pb-16 md:pt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div className="flex min-w-0 flex-col">
                <Link href="/#work" className="inline-flex w-fit items-center gap-2 py-2 text-[0.8rem] font-bold uppercase tracking-[0.08em] [font-stretch:115%] decoration-pink decoration-[3px] underline-offset-[6px] hover:underline">
                  <span aria-hidden="true">←</span> All work
                </Link>
                <div className="mt-10 md:mt-16 lg:mt-auto lg:pt-16">
                  <p className="kicker">
                    Case study {String(index + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
                  </p>
                  <h1 className="font-display mt-4 text-[16vw] sm:text-[clamp(3.25rem,13vw,10.5rem)] lg:text-[clamp(3.25rem,8.6vw,10.5rem)]">
                    <RisoLine>{study.client}</RisoLine>
                  </h1>
                  <p className="mt-6 max-w-[22ch] text-[clamp(1.5rem,3.2vw,2.4rem)] font-semibold leading-[1.15]">{study.title}</p>
                  <p className="mt-5 max-w-[48ch] text-[1.1rem] leading-relaxed text-ink-soft">{study.summary}</p>
                </div>
              </div>
              <div className="w-full max-w-[34rem] self-end justify-self-center border-2 border-ink bg-sheet lg:justify-self-end">
                <Cover study={study} id={`study-${study.slug}`} />
              </div>
            </div>
            {meta.length > 0 && (
              <dl className="wrap grid border-t-2 border-ink sm:grid-cols-3 sm:border-t-0">
                {meta.map((m) => (
                  <div key={m.label} className="border-b-2 border-ink py-5 last:border-b-0 sm:border-b-0 sm:border-t-2 sm:pr-6">
                    <dt className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-ink-soft [font-stretch:115%]">{m.label}</dt>
                    <dd className="mt-1.5 text-[1.05rem] font-semibold leading-snug">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </header>

          {story.length > 0 && (
            <div className="wrap grid gap-12 py-16 md:gap-16 md:py-24">
              {story.map((s, i) => (
                <section key={s.label} className="grid gap-5 border-t-2 border-ink pt-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10" aria-labelledby={`story-${i}`}>
                  <h2 id={`story-${i}`} className="font-display text-[clamp(2.4rem,4.5vw,4rem)]">
                    {s.label}
                  </h2>
                  <p className="max-w-[54ch] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.55]">{s.text}</p>
                </section>
              ))}
            </div>
          )}

          {study.results.length > 0 && (
            <section className="grain border-y-2 border-ink bg-yellow" aria-labelledby="results-title">
              <div className="wrap py-14 md:py-20">
                <h2 id="results-title" className="kicker">
                  What it added up to
                </h2>
                <ul className={`mt-8 grid gap-10 ${study.results.length > 1 ? "sm:grid-cols-2" : ""} ${study.results.length > 2 ? "lg:grid-cols-3" : ""}`}>
                  {study.results.map((r) => (
                    <li key={r.label} className="border-t-2 border-ink pt-4">
                      <p className="font-display text-[clamp(4.5rem,13vw,10rem)] leading-[0.85]">{r.value}</p>
                      <p className="mt-3 max-w-[26ch] text-[1.2rem] font-semibold leading-snug">{r.label}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-10 max-w-[64ch] text-[0.95rem] leading-relaxed">
                  {study.client} is a made-up client, like Nova Studio itself. The brief, the work and the numbers are part of a portfolio piece.
                </p>
              </div>
            </section>
          )}
        </article>

        {next.slug !== study.slug && (
          <nav aria-label="Next case study" className="border-b-2 border-ink">
            <Link href={`/work/${next.slug}`} className="poster-card group block">
              <div className="wrap grid items-center gap-8 py-12 sm:grid-cols-[minmax(0,1fr)_10rem] md:py-16 md:grid-cols-[minmax(0,1fr)_14rem]">
                <div className="min-w-0">
                  <p className="kicker">Next project</p>
                  <p className="font-display mt-4 text-[clamp(3rem,9vw,8rem)] decoration-pink decoration-[0.06em] underline-offset-[0.08em] group-hover:underline">
                    {next.client} <span aria-hidden="true">→</span>
                  </p>
                  <p className="mt-4 text-[1.2rem] font-semibold">{next.title}</p>
                </div>
                <div className="w-40 border-2 border-ink bg-sheet sm:w-full">
                  <Cover study={next} id={`next-${next.slug}`} />
                </div>
              </div>
            </Link>
          </nav>
        )}

        <section className="grain border-b-2 border-ink bg-pink" aria-labelledby="cta-title">
          <div className="wrap flex flex-wrap items-end justify-between gap-8 py-14 md:py-20">
            <h2 id="cta-title" className="font-display max-w-[14ch] text-[clamp(2.75rem,7vw,6rem)]">
              Got something loud to make?
            </h2>
            <Link href="/#contact" className="btn">
              Start a project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
