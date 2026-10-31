import type { Step } from "@/lib/content";

export function Process({ steps }: { steps: Step[] }) {
  return (
    <section id="process" className="bg-ink text-paper" aria-labelledby="process-title">
      <div className="wrap py-16 md:py-24">
        <p className="kicker text-yellow">How a project runs</p>
        <h2 id="process-title" className="font-display mt-4 max-w-[16ch] text-[clamp(2.75rem,8vw,6.5rem)]">
          From first chat to hand-over
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-paper/35 pt-6">
              <span className="font-display block text-[4.5rem] text-pink" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-4 text-[2.4rem]">{s.title}</h3>
              {s.duration && (
                <p className="mt-3 text-[0.78rem] font-bold uppercase tracking-[0.08em] text-yellow [font-stretch:115%]">{s.duration}</p>
              )}
              <p className="mt-3 max-w-[34ch] leading-relaxed text-paper/85">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
