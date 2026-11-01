"use client";

import { useId, useState } from "react";

import type { Service } from "@/lib/content";

export function Services({ services }: { services: Service[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="services" className="cv-auto relative overflow-hidden border-t border-line py-24 md:py-36" aria-labelledby="services-title">
      <p className="ghost sd-drift-right top-1/3 text-[26vw]" data-text="Services" aria-hidden="true" />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow sd-up">What we do</p>
            <h2 id="services-title" className="display sd-up mt-6 text-[clamp(2.75rem,6.5vw,6rem)]">
              End-to-end
              <br /> creative services.
            </h2>
          </div>
          <p className="sd-up max-w-[42ch] text-mute lg:col-span-5 lg:pb-2">
            We work best as a long-term creative partner: close to your team, clear about the goal, and focused on the work that actually moves the needle.
          </p>
        </div>

        <ul className="mt-16 border-t border-line md:mt-24">
          {services.map((s, i) => {
            const isOpen = open === i;
            const id = `${base}-${i}`;
            return (
              <li key={s.title} className="sd-up border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group relative flex w-full items-center gap-5 py-7 text-left md:gap-10 md:py-9"
                  >
                    <span className={`w-8 shrink-0 text-[0.8rem] tracking-[0.14em] transition-colors ${isOpen ? "text-lime" : "text-mute"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`display flex-1 text-[clamp(1.6rem,4.4vw,3.6rem)] tracking-[-0.025em] transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-3 ${
                        isOpen ? "text-lime" : "group-hover:text-lime"
                      }`}
                    >
                      {s.title}
                    </span>
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-out-expo ${
                        isOpen ? "rotate-45 border-lime bg-lime text-night" : "border-line group-hover:border-lime"
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                        <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </span>
                    <span className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-lime transition-transform duration-700 ease-out-expo group-hover:scale-x-100" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  aria-label={s.title}
                  className={`grid transition-[grid-template-rows] duration-700 ease-out-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="grid gap-6 pb-10 md:grid-cols-12 md:gap-10 md:pb-12">
                      <p className="text-[1.1rem] leading-relaxed text-bone/85 md:col-span-6 md:col-start-2 md:pl-0 lg:text-[1.2rem]">{s.description}</p>
                      {s.tags.length > 0 && (
                        <ul className="flex flex-wrap content-start gap-2 md:col-span-5" aria-label={`${s.title} includes`}>
                          {s.tags.map((t) => (
                            <li key={t} className="rounded-full border border-line px-4 py-1.5 text-[0.8rem] text-bone/80">
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
