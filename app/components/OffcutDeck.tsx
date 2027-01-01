"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Arrow } from "./Icons";

/** `poster` is drawn on the server and handed over ready-made */
export type DeckItem = {
  title: string;
  note: string;
  poster: React.ReactNode;
};

// Where each print sits in the pile, front first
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
 * The offcuts as a pile of prints that shuffles: every few seconds the front one is thrown aside
 * and goes to the back. It only plays while it's on screen, pauses on hover and focus, has a pause
 * button, and stays still for anyone who has turned motion off.
 */
export function OffcutDeck({ items }: { items: DeckItem[] }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const reduced = useSyncExternalStore(onReducedChange, () => matchMedia(reducedQuery).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const busy = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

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
    if (!playing || held || !onScreen) return;
    const id = window.setTimeout(next, INTERVAL);
    return () => window.clearTimeout(id);
  }, [playing, held, onScreen, next, order]);

  const front = items[order[0]];

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="relative aspect-[4/5] w-full">
        {items.map((item, i) => {
          const pos = order.indexOf(i);
          const isLeaving = leaving === i;
          const slot = slots[Math.min(pos, slots.length - 1)];
          return (
            <div
              key={item.title}
              aria-hidden={pos !== 0}
              className="deck-card bg-[#f8f7f3] shadow-[0_2px_4px_rgb(0_0_0/0.3),0_40px_80px_-30px_rgb(0_0_0/0.85)]"
              style={{
                transform: isLeaving ? away : slot.t,
                opacity: isLeaving ? 0 : slot.o,
                zIndex: isLeaving ? 60 : 50 - pos,
              }}
            >
              {item.poster}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="label">
            <span className="text-lime">{String(order[0] + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")} · {front.title}
          </p>
          <p className="mt-2 max-w-[38ch] text-[0.95rem] leading-relaxed text-bone/85">{front.note}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime"
            aria-label={playing ? "Pause the offcuts" : "Play the offcuts"}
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
            aria-label="Next offcut"
          >
            <Arrow className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
