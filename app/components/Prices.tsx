import type { Price } from "@/lib/content";

export function Prices({ prices }: { prices: Price[] }) {
  return (
    <section id="prices" className="relative overflow-hidden border-t border-line py-24 md:py-36" aria-labelledby="prices-title">
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow sd-up">Prices</p>
            <h2 id="prices-title" className="display sd-up mt-6 text-[clamp(2.75rem,6.5vw,6rem)]">
              What it costs.
            </h2>
          </div>
          <p className="sd-up max-w-[40ch] text-mute lg:col-span-5 lg:pb-2">
            A fixed price, agreed before we start. Half up front, half when you&apos;re happy with it.
          </p>
        </div>

        <ul className="mt-16 border-t border-line md:mt-24">
          {prices.map((p) => (
            <li key={p.title} className="sd-up grid gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-10 md:py-10">
              <h3 className="display text-[clamp(1.8rem,4vw,3.4rem)] tracking-[-0.025em] md:col-span-5">{p.title}</h3>
              <p className="md:col-span-3">
                <span className="label mr-2">From</span>
                <span className="display text-[clamp(1.6rem,3vw,2.5rem)] text-lime">{p.from}</span>
              </p>
              <p className="max-w-[44ch] leading-relaxed text-bone/85 md:col-span-4">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
