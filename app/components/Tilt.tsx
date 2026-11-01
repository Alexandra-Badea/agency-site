"use client";

import { useRef } from "react";

/** Tips its contents a few degrees towards the mouse, for the 3D covers */
export function Tilt({ children, className = "", max = 5 }: { children: React.ReactNode; className?: string; max?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !el.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.current.style.setProperty("--tilt-y", `${(px * max * 2).toFixed(2)}deg`);
    el.current.style.setProperty("--tilt-x", `${(-py * max * 2).toFixed(2)}deg`);
  };
  const reset = () => {
    el.current?.style.setProperty("--tilt-x", "0deg");
    el.current?.style.setProperty("--tilt-y", "0deg");
  };
  return (
    <div ref={el} className={className} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </div>
  );
}
