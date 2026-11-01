import { AnchorLink } from "./AnchorLink";

import { Arrow } from "./Icons";
import { Magnetic } from "./Magnetic";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-lime text-night" aria-labelledby="cta-title">
      <p
        className="sd-drift-left display deco pointer-events-none absolute -bottom-[0.18em] left-0 whitespace-nowrap text-[22vw] leading-none text-night/[0.06]"
        data-text="Let's talk · Let's talk · Let's talk"
        aria-hidden="true"
      />
      <div className="wrap relative grid gap-12 py-24 md:py-36 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="flex items-center gap-4 text-[0.8rem] font-semibold uppercase tracking-[0.16em] before:h-px before:w-8 before:bg-night">
            Let&apos;s create something
          </p>
          <h2 id="cta-title" className="display mt-6 text-[clamp(2.5rem,12vw,9.5rem)]">
            Your brand.
            <br /> Amplified.
          </h2>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Magnetic>
            <AnchorLink
              href="/#contact"
              className="group grid aspect-square w-40 place-items-center rounded-full bg-night text-center text-lime transition-transform duration-500 ease-out-expo hover:scale-105 md:w-48"
            >
              <span className="flex flex-col items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.14em]">
                <Arrow dir="up-right" className="h-6 w-6 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                Start a project
              </span>
            </AnchorLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
