import type { Step } from "@/lib/content";

export function Process({ steps }: { steps: Step[] }) {
  return (
    <section id="process" className="cv-auto relative overflow-hidden py-24 md:py-36" aria-labelledby="process-title">
      <p className="ghost sd-drift-left top-24 text-[30vw]" data-text="Process" aria-hidden="true" />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow sd-up">How we work</p>
            <h2 id="process-title" className="display sd-up mt-6 text-[clamp(2.75rem,6.5vw,6rem)]">
              A process built
              <br /> for clarity.
            </h2>
          </div>
          <p className="sd-up max-w-[40ch] text-mute lg:col-span-5 lg:pb-2">
            Four stages, about four months, and one project lead with you from the first conversation to the hand-over.
          </p>
        </div>

        {/* A lime line that draws across the steps as you scroll to them */}
        <div className="relative mt-16 h-px bg-line md:mt-24" aria-hidden="true">
          <div className="sd-grow-x absolute inset-0 bg-lime" />
        </div>
        <ol className="grid border-x border-b border-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`sd-up group relative overflow-hidden border-line p-8 transition-colors duration-500 hover:bg-card md:p-10 ${i > 0 ? "border-t sm:border-t-0" : ""} ${
                i % 2 === 1 ? "sm:border-l" : ""
              } ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""}`}
            >
              <span
                className="display deco pointer-events-none absolute -right-2 -top-3 text-[7rem] leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_rgb(200_255_0/0.3)] group-hover:text-lime/15"
                data-text={String(i + 1).padStart(2, "0")}
                aria-hidden="true"
              />
              <p className="relative text-[0.75rem] font-medium uppercase tracking-[0.14em] text-lime">
                {String(i + 1).padStart(2, "0")}
                {s.duration && ` · ${s.duration}`}
              </p>
              <h3 className="display relative mt-16 text-[clamp(1.7rem,2.4vw,2.25rem)] tracking-[-0.025em]">{s.title}</h3>
              <p className="relative mt-4 leading-relaxed text-mute">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
