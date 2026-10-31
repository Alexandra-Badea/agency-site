import Link from "next/link";

import { navLinks } from "./Header";
import { Mark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div className="flex items-end gap-4">
            <Mark className="mb-[0.6em] h-[clamp(2.5rem,6vw,4.5rem)] w-auto" />
            <p className="font-display text-[clamp(5rem,20vw,15rem)] leading-[0.78]">Nova</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-[0.85rem] font-bold uppercase tracking-[0.06em] [font-stretch:112%]">
              {[...navLinks, { href: "/#contact", label: "Start a project" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 decoration-pink decoration-2 underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap items-start justify-between gap-x-10 gap-y-3 border-t border-paper/25 pt-6 text-[0.95rem] text-paper/80">
          <p className="max-w-[62ch]">
            Nova Studio is a made-up studio, and so are its clients. This website was designed and built by{" "}
            <a href="https://pagesbyalexa.com" className="link-ink text-paper">
              Pages by Alexa
            </a>
            .
          </p>
          <p>© 2026</p>
        </div>
      </div>
    </footer>
  );
}
