"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

/** Below tablet width the sections move into a menu that opens under the header. */
export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);

  // Escape, or a tap anywhere else, closes it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={root} className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-[0.8rem] font-bold uppercase tracking-[0.08em] [font-stretch:115%]"
      >
        {open ? "Close" : "Menu"}
        <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
          {open ? (
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2.4" />
          ) : (
            <path d="M3 6.5h14M3 13.5h14" stroke="currentColor" strokeWidth="2.4" />
          )}
        </svg>
      </button>

      <div id={id} hidden={!open} className="absolute inset-x-0 top-full border-b-2 border-ink bg-paper">
        <nav aria-label="Sections" className="wrap animate-roll-in pb-4 pt-1 motion-reduce:animate-none">
          <ul>
            {links.map((l, i) => (
              <li key={l.href} className="border-b border-ink/20 last:border-0">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-3.5 font-display text-[2.4rem] leading-none"
                >
                  <span className="w-8 text-[0.75rem] font-bold tracking-[0.08em] [font-stretch:120%]">0{i + 1}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
