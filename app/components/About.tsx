import { AnchorLink } from "./AnchorLink";

import type { About as AboutContent } from "@/lib/content";

import { Arrow } from "./Icons";

/** A big paragraph whose words light up as you read down the page */
function Statement({ text }: { text: string }) {
  const words = text.split(/\s+/);
  return (
    <p className="max-w-[24ch] text-[clamp(1.5rem,2.9vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.015em]">
      {words.map((w, i) => (
        <span key={i} className="sd-lit">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

export function About({ about }: { about: AboutContent }) {
  const [statement, ...rest] = about.paragraphs;
  return (
    <section id="about" className="relative overflow-hidden border-y border-line bg-coal py-24 md:py-36" aria-labelledby="about-title">
      <div className="wrap relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow sd-up">About the studio</p>
          <h2 id="about-title" className="display sd-up mt-6 max-w-[14ch] text-[clamp(2.1rem,9.6vw,5.75rem)]">
            {about.heading}
          </h2>
          <div className="mt-12 md:mt-16">{statement && <Statement text={statement} />}</div>
          {rest.map((p, i) => (
            <p key={i} className="sd-up mt-8 max-w-[56ch] text-[1.05rem] leading-relaxed text-mute">
              {p}
            </p>
          ))}

          {about.team.length > 0 && (
            <div className="mt-16 max-w-2xl">
              <h3 className="label">The team</h3>
              <ul className="mt-5 border-t border-line">
                {about.team.map((p) => (
                  <li key={p.name} className="sd-up group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-5">
                    <span className="display text-[1.35rem] tracking-[-0.02em] transition-colors group-hover:text-lime">{p.name}</span>
                    <span className="text-[0.95rem] text-mute">{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 self-start lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8 lg:mt-28">
          {about.availabilityHeading && (
            <div className="sd-up relative overflow-hidden bg-lime p-8 text-night md:p-10">
              <p className="flex items-center gap-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-night/60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-night" />
                </span>
                Availability
              </p>
              <p className="display mt-6 text-[clamp(1.9rem,3.2vw,2.75rem)]">{about.availabilityHeading}</p>
              {about.availabilityText && <p className="mt-4 max-w-[34ch] text-night/75">{about.availabilityText}</p>}
              <AnchorLink href="/#contact" className="btn btn-dark mt-8">
                Start a project <Arrow />
              </AnchorLink>
            </div>
          )}
          {about.facts.length > 0 && (
            <dl className="grid grid-cols-2 gap-4">
              {about.facts.map((f) => (
                <div key={f.label} className="sd-up flex flex-col border border-line bg-card/60 p-6 transition-colors hover:border-lime/40">
                  <dt className="label order-2 mt-2">{f.label}</dt>
                  <dd className="display -order-1 text-[clamp(1.35rem,2.2vw,1.85rem)] tracking-[-0.02em]">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
