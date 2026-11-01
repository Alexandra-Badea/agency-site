"use client";

import { useRef } from "react";

/** Pulls its child a little towards the mouse when it's close */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !el.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const reset = () => {
    if (el.current) el.current.style.transform = "";
  };
  return (
    <div className="p-6 -m-6" onPointerMove={onMove} onPointerLeave={reset}>
      <div ref={el} className="transition-transform duration-500 ease-out-expo">
        {children}
      </div>
    </div>
  );
}
