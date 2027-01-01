import type { Studio } from "@/lib/content";

/** The two of them, their hands at work, and where to find them */
export function About({ studio }: { studio: Studio }) {
  return (
    <section id="studio" className="relative overflow-hidden border-y border-line bg-coal py-24 md:py-36" aria-labelledby="studio-title">
      <div className="wrap relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow sd-up">The studio</p>
            <h2 id="studio-title" className="display sd-up mt-6 max-w-[14ch] text-[clamp(2.4rem,7vw,6rem)]">
              {studio.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            {studio.paragraphs.map((p, i) => (
              <p key={i} className={`sd-up max-w-[46ch] text-[1.05rem] leading-relaxed ${i === 0 ? "text-bone/90" : "mt-5 text-mute"}`}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <ul className="mt-16 grid gap-10 sm:grid-cols-2 md:mt-24 lg:gap-12">
          {studio.people.map((p) => (
            <li key={p.name} className="sd-up">
              {p.photo && (
                <div className="aspect-[4/5] overflow-hidden bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt={p.photoAlt} width={1200} height={1500} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </div>
              )}
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="display text-[clamp(1.6rem,2.6vw,2.25rem)] tracking-[-0.02em]">{p.name}</h3>
                <p className="label">{p.role}</p>
              </div>
              {p.line && <p className="mt-3 max-w-[40ch] leading-relaxed text-mute">{p.line}</p>}
            </li>
          ))}
        </ul>

        <dl className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 md:mt-24">
          <div className="bg-coal p-6 md:p-8">
            <dt className="label">Find us</dt>
            <dd className="mt-3 leading-relaxed">
              {studio.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </dd>
          </div>
          <div className="bg-coal p-6 md:p-8">
            <dt className="label">Ring</dt>
            <dd className="mt-3">
              <a href={`tel:+44${studio.phone.replace(/\D/g, "").replace(/^0/, "")}`} className="link-draw hover:text-lime">
                {studio.phone}
              </a>
            </dd>
          </div>
          <div className="bg-coal p-6 md:p-8">
            <dt className="label">Hours</dt>
            <dd className="mt-3 leading-relaxed">{studio.hours}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
