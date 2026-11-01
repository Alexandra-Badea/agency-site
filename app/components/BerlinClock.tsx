"use client";

import { useSyncExternalStore } from "react";

const format = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" }).format(new Date());

const everyFewSeconds = (tick: () => void) => {
  const id = window.setInterval(tick, 15_000);
  return () => window.clearInterval(id);
};

/** The time in the studio's city, ticking over each minute */
export function BerlinClock() {
  const time = useSyncExternalStore(everyFewSeconds, format, () => "--:--");
  return <span>{time}</span>;
}
