import type { About as AboutContent } from "@/lib/content";

/** A print test strip of the inks the studio owns, and what they make together */
function InkStrip() {
  const swatches = [
    { name: "Fluorescent pink", className: "bg-pink" },
    { name: "Yellow", className: "bg-yellow" },
    { name: "Pink over yellow", className: "bg-overprint" },
    { name: "Black", className: "bg-ink" },
  ];
  return (
    <figure className="border-2 border-ink bg-sheet p-4 sm:p-5">
      <figcaption className="kicker">Inks in the drum</figcaption>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map((s) => (
          <li key={s.name}>
            <span className={`grain block aspect-[4/3] border-[1.5px] border-ink ${s.className}`} aria-hidden="true" />
            <span className="mt-2 block text-[0.85rem] font-semibold leading-tight">{s.name}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function About({ about }: { about: AboutContent }) {
  return (
    <section id="studio" className="border-b-2 border-ink" aria-labelledby="studio-title">
      <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <p className="kicker">The studio</p>
          <h2 id="studio-title" className="font-display mt-4 text-[clamp(2.6rem,7vw,6rem)] leading-[1]">
            {about.heading}
          </h2>
          <div className="mt-8 max-w-[60ch] space-y-5 text-[1.15rem] leading-relaxed">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-10 lg:pt-4">
          <InkStrip />
          {about.facts.length > 0 && (
            <dl className="grid grid-cols-2 border-t-2 border-ink">
              {about.facts.map((f, i) => (
                <div key={f.label} className={`border-b-2 border-ink py-4 ${i % 2 === 0 ? "pr-4" : "border-l-2 pl-4"}`}>
                  <dt className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-ink-soft [font-stretch:115%]">{f.label}</dt>
                  <dd className="font-display mt-2 text-[clamp(1.6rem,3vw,2.25rem)]">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {about.team.length > 0 && (
            <div>
              <h3 className="kicker">Who you&apos;ll work with</h3>
              <ul className="mt-4">
                {about.team.map((p) => (
                  <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-ink/25 py-3">
                    <span className="text-[1.1rem] font-semibold">{p.name}</span>
                    <span className="text-ink-soft">{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
