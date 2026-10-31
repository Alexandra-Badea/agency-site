import Link from "next/link";

import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#studio", label: "Studio" },
  { href: "/#process", label: "Process" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <div className="wrap relative flex h-16 items-center gap-2 md:gap-8">
        <Link href="/" className="mr-auto" aria-label="Nova Studio, home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block px-2.5 py-2 text-[0.85rem] font-bold uppercase tracking-[0.06em] [font-stretch:112%] decoration-pink decoration-[3px] underline-offset-[6px] hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/#contact" className="btn hidden min-h-11 px-4 text-[0.8rem] sm:inline-flex md:hidden lg:inline-flex">
          Start a project
        </Link>
        <MobileMenu links={[...navLinks, { href: "/#contact", label: "Start a project" }]} />
      </div>
    </header>
  );
}
