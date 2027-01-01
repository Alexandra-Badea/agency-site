import { caseStudies, studio as builtInStudio, type CaseStudy, type Studio } from "@/lib/content";

import { AnchorLink } from "./AnchorLink";
import { Arrow } from "./Icons";
import { Logo } from "./Logo";

const columnsFor = (work: Pick<CaseStudy, "slug" | "client">[]) => [
  { title: "Work", links: work.map((c) => ({ href: `/work/${c.slug}`, label: c.client })) },
  {
    title: "Studio",
    links: [
      { href: "/#offcuts", label: "Offcuts" },
      { href: "/#studio", label: "Who we are" },
      { href: "/#prices", label: "Prices" },
      { href: "/#contact", label: "Write to us" },
    ],
  },
];

export function Footer({ work = caseStudies, studio = builtInStudio }: { work?: Pick<CaseStudy, "slug" | "client">[]; studio?: Studio }) {
  const columns = columnsFor(work);
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20 md:pt-28">
      <div className="wrap relative grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="text-[2rem]" />
          <p className="mt-5 max-w-[34ch] text-mute">Posters, identities and websites. Two of us, in Hackney.</p>
          <address className="mt-8 grid gap-1 text-[0.95rem] not-italic leading-relaxed text-bone/85">
            <span>Nova</span>
            {studio.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <a href={`tel:+44${studio.phone.replace(/\D/g, "").replace(/^0/, "")}`} className="link-draw mt-2 w-fit hover:text-lime">
              {studio.phone}
            </a>
          </address>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:col-span-6 md:col-start-7">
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
        <p>© 2026 Nova · Mira Voss &amp; Sam Okafor</p>
        <p>{studio.hours}</p>
        <a href="#main" className="link-draw inline-flex items-center gap-2 text-bone hover:text-lime">
          Back to top <Arrow dir="up" />
        </a>
      </div>
    </footer>
  );
}
