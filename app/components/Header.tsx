"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { AnchorLink } from "./AnchorLink";
import { Arrow } from "./Icons";
import { Logo } from "./Logo";
import { navLinks } from "./nav";

/**
 * Transparent over the opening, solid once you scroll, tucked away while you scroll down and back
 * as soon as you scroll up. Below laptop width the links move into a full-screen menu.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 640 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The open menu takes over the screen: no page scrolling behind it, Escape closes it
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-out-expo ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "border-b border-line bg-night/80 backdrop-blur-xl" : "border-b border-transparent"}`}
      >
        <div className={`wrap flex items-center gap-8 transition-[height] duration-500 ease-out-expo ${scrolled ? "h-16" : "h-20 md:h-24"}`}>
          <Link href="/" className="relative z-[71] mr-auto" aria-label="Nova Studio, home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <AnchorLink href={l.href} className="link-draw text-[0.8rem] font-medium uppercase tracking-[0.14em] text-bone/80 hover:text-bone">
                    {l.label}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </nav>
          <AnchorLink href="/#contact" className="btn btn-lime hidden min-h-11 px-5 text-[0.75rem] sm:inline-flex">
            Start a project
          </AnchorLink>
          <button
            ref={button}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            className="relative z-[71] -mr-2 flex h-11 items-center gap-3 px-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] lg:hidden"
          >
            {open ? "Close" : "Menu"}
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-px w-6 bg-bone transition-transform duration-500 ease-out-expo ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-6 bg-bone transition-transform duration-500 ease-out-expo ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        id="menu"
        hidden={!open}
        className="fixed inset-0 z-[70] overflow-y-auto bg-night lg:hidden"
      >
        <div className="hairline-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_60%_at_80%_20%,black,transparent)]" aria-hidden="true" />
        <nav aria-label="Menu" className="wrap relative flex min-h-full flex-col pb-10 pt-28">
          <ul className="flex-1">
            {navLinks.map((l, i) => (
              <li key={l.href} className="border-b border-line">
                <AnchorLink
                  ref={i === 0 ? firstLink : undefined}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-5 py-4"
                >
                  <span className="w-6 text-[0.75rem] tracking-[0.14em] text-lime">0{i + 1}</span>
                  <span className="rise display text-[clamp(2.75rem,13vw,5.5rem)]">
                    <span style={{ ["--i" as string]: i } as React.CSSProperties}>{l.label}</span>
                  </span>
                </AnchorLink>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <AnchorLink href="/#contact" onClick={() => setOpen(false)} className="btn btn-lime">
              Start a project <Arrow />
            </AnchorLink>
            <p className="label">Berlin · 52°N</p>
          </div>
        </nav>
      </div>
    </>
  );
}
