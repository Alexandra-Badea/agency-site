import { spell, type Service } from "@/lib/content";

export function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="grain border-b-2 border-ink bg-yellow" aria-labelledby="services-title">
      <div className="wrap py-16 md:py-24">
        <p className="kicker">What we do</p>
        <h2 id="services-title" className="font-display mt-4 max-w-[14ch] text-[clamp(2.75rem,8vw,6.5rem)]">
          {spell(services.length)} things done properly
        </h2>
        <ol className="mt-12 border-t-2 border-ink md:mt-16">
          {services.map((s, i) => (
            <li
              key={s.title}
              className="stretch-row grid gap-x-8 gap-y-4 border-b-2 border-ink py-7 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,24rem)] md:items-baseline md:py-9 xl:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,28rem)]"
            >
              <span className="text-[0.8rem] font-bold tracking-[0.08em] [font-stretch:120%]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="stretch-title font-display text-[clamp(2.4rem,6vw,4.75rem)]">{s.title}</h3>
              <div>
                <p className="text-[1.05rem] leading-relaxed">{s.description}</p>
                {s.tags.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${s.title} includes`}>
                    {s.tags.map((t) => (
                      <li key={t} className="border-[1.5px] border-ink px-2.5 py-1 text-[0.75rem] font-bold uppercase tracking-[0.06em] [font-stretch:112%]">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
