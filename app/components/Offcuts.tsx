import { Suspense } from "react";

import type { Offcut } from "@/lib/content";

import { OffcutDeck } from "./OffcutDeck";
import { Poster } from "./Poster";

/** The studio's own experiments, labelled as exactly that */
export function Offcuts({ offcuts }: { offcuts: Offcut[] }) {
  return (
    <section id="offcuts" className="relative overflow-hidden border-t border-line py-24 md:py-36" aria-labelledby="offcuts-title">
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="eyebrow sd-up">Offcuts</p>
          <h2 id="offcuts-title" className="display sd-up mt-6 text-[clamp(2.75rem,7vw,6.5rem)]">
            Not client work.
          </h2>
          <p className="sd-up mt-8 max-w-[40ch] text-[1.05rem] leading-relaxed text-mute">
            What we print when the risograph is free: tests, leftovers and ideas nobody paid for. Two inks each, drawn in code, slightly out of register on purpose.
          </p>
        </div>
        <div className="sd-up mx-auto w-full max-w-[22rem] sm:max-w-[24rem] lg:col-span-5 lg:col-start-8 lg:max-w-[26rem]">
          <Suspense>
            <OffcutDeck
              items={offcuts.map((o, i) => ({
                title: o.title,
                note: o.note,
                poster: <Poster id={`offcut-${i}`} kind={o.kind} inks={o.inks} words={o.words} label={`${o.title}: a two-ink test print`} />,
              }))}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
