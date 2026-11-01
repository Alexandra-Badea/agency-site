import { caseStudies, type CaseStudy } from "@/lib/content";

import { AnchorLink } from "./AnchorLink";
import { BerlinClock } from "./BerlinClock";
import { Arrow } from "./Icons";
import { Logo } from "./Logo";

const columnsFor = (work: Pick<CaseStudy, "slug" | "client">[]) => [
  {
    title: "Studio",
    links: [
      { href: "/#about", label: "About" },
      { href: "/#services", label: "Services" },
      { href: "/#process", label: "Process" },
    ],
  },
  { title: "Work", links: work.map((c) => ({ href: `/work/${c.slug}`, label: c.client })) },
  {
    title: "Contact",
    links: [
      { href: "/#contact", label: "Start a project" },
      { href: "/#contact", label: "Say hello" },
    ],
  },
];

export function Footer({ work = caseStudies }: { work?: Pick<CaseStudy, "slug" | "client">[] }) {
  const columns = columnsFor(work);
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20 md:pt-28">
      <div className="wrap relative grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="text-[2rem]" />
          <p className="mt-5 max-w-[34ch] text-mute">A creative studio building brands that move culture. Based in Berlin, working across Europe.</p>
          <p className="mt-8 flex items-center gap-3 text-[0.9rem]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            <span className="text-mute">Berlin</span> <BerlinClock />
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
          {columns.map((c) => (
            <div key={c.title}>
              <h2 className="label">{c.title}</h2>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <AnchorLink href={l.href} prefetch={false} className="link-draw text-bone/85 hover:text-lime">
                      {l.label}
                    </AnchorLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* The wordmark, as wide as the page */}
      <p
        className="display deco sd-up pointer-events-none mt-20 select-none whitespace-nowrap text-center text-[31vw] leading-[0.78] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(200_255_0/0.35)] md:mt-28"
        data-text="Nova"
        aria-hidden="true"
      />

      <div className="wrap relative flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-line py-7 text-[0.85rem] text-mute">
        <p>© 2026 Nova Studio</p>
        <p className="max-w-[60ch]">
          A made-up studio with made-up clients. Designed and built by{" "}
          <a href="https://pagesbyalexa.com" className="link-draw text-bone hover:text-lime">
            Pages by Alexa
          </a>
          .
        </p>
        <a href="#main" className="link-draw inline-flex items-center gap-2 text-bone hover:text-lime">
          Back to top <Arrow dir="up" />
        </a>
      </div>
    </footer>
  );
}
