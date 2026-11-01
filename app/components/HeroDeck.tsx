"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Arrow } from "./Icons";

/** `poster` is drawn on the server and handed over ready-made */
export type DeckItem = {
  slug: string;
  client: string;
  services: string[];
  accent: string;
  poster: React.ReactNode;
};

// Where each card sits in the pile, front first
const slots = [
  { t: "translate3d(0,0,0) rotate(0deg) scale(1)", o: 1 },
  { t: "translate3d(7%,-3%,0) rotate(5deg) scale(.94)", o: 1 },
  { t: "translate3d(-7%,-5%,0) rotate(-6deg) scale(.89)", o: 1 },
  { t: "translate3d(9%,-7%,0) rotate(9deg) scale(.85)", o: 0.85 },
  { t: "translate3d(-9%,-8%,0) rotate(-10deg) scale(.81)", o: 0.7 },
];
const away = "translate3d(55%,-4%,0) rotate(14deg) scale(.96)";
const INTERVAL = 3800;

const reducedQuery = "(prefers-reduced-motion: reduce)";
const onReducedChange = (cb: () => void) => {
  const mq = matchMedia(reducedQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * The client posters as a pile that shuffles: every few seconds the front one is thrown aside
 * and goes to the back. It pauses on hover and focus, has a pause button, and stays still for
 * anyone who has turned motion off.
 */
export function HeroDeck({ items }: { items: DeckItem[] }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  // Plays by itself unless motion is turned off; the button overrides either way
  const reduced = useSyncExternalStore(onReducedChange, () => matchMedia(reducedQuery).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  const [held, setHeld] = useState(false);
  const busy = useRef(false);

  const next = useCallback(() => {
    if (busy.current || items.length < 2) return;
    busy.current = true;
    setLeaving(order[0]);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
      busy.current = false;
    }, 520);
  }, [order, items.length]);

  useEffect(() => {
    if (!playing || held) return;
    const id = window.setTimeout(next, INTERVAL);
    return () => window.clearTimeout(id);
  }, [playing, held, next, order]);

  const front = items[order[0]];

  return (
    <div
      className="relative"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* The front poster's colour glows behind the pile */}
      <div
        className="pointer-events-none absolute -inset-[45%] -z-10 transition-opacity duration-1000"
        style={{ background: `radial-gradient(closest-side, color-mix(in oklab, ${front.accent} 22%, transparent), transparent)` }}
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] w-full">
        {items.map((item, i) => {
          const pos = order.indexOf(i);
          const isFront = pos === 0;
          const isLeaving = leaving === i;
          const slot = slots[Math.min(pos, slots.length - 1)];
          return (
            <Link
              key={item.slug}
              href={`/work/${item.slug}`}
              prefetch={false}
              tabIndex={isFront ? 0 : -1}
              aria-hidden={!isFront}
              aria-label={isFront ? `${item.client}: see the case study` : undefined}
              data-cursor-label="View"
              className="deck-card block bg-[#f8f7f3] shadow-[0_2px_4px_rgb(0_0_0/0.3),0_40px_80px_-30px_rgb(0_0_0/0.85)]"
              style={{
                transform: isLeaving ? away : slot.t,
                opacity: isLeaving ? 0 : slot.o,
                zIndex: isLeaving ? 60 : 50 - pos,
                pointerEvents: isFront ? "auto" : "none",
              }}
            >
              {item.poster}
            </Link>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <Link href={`/work/${front.slug}`} prefetch={false} className="group min-w-0" tabIndex={-1} aria-hidden="true">
          <p className="label">
            <span className="text-lime">{String(order[0] + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
          </p>
          <p className="mt-1 truncate text-[0.95rem] font-medium">
            {front.client} <span className="text-mute">· {front.services.slice(0, 2).join(", ")}</span>
          </p>
        </Link>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime"
            aria-label={playing ? "Pause the posters" : "Play the posters"}
          >
            {playing ? (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true"><path d="M4.5 3h2.2v10H4.5zM9.3 3h2.2v10H9.3z" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true"><path d="M5 3l8 5-8 5z" fill="currentColor" /></svg>
            )}
          </button>
          <button
            type="button"
            onClick={next}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime"
            aria-label="Next poster"
          >
            <Arrow className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
