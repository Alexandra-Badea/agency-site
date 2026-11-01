"use client";

import { useEffect, useRef } from "react";

/**
 * A lime dot with a trailing ring, only for mouse users. It grows over links and turns into a
 * "View" disc over the work. Anything can ask for a label with data-cursor-label.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -200;
    let y = -200;
    let rx = x;
    let ry = y;
    let frame = 0;

    const tick = () => {
      rx += (x - rx) * (reduced ? 1 : 0.2);
      ry += (y - ry) * (reduced ? 1 : 0.2);
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (root.current?.dataset.visible !== "true") {
        rx = x;
        ry = y;
        root.current?.setAttribute("data-visible", "true");
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor-label], a, button, label, summary, input, textarea, select");
      let state = "default";
      let text = "";
      if (el?.dataset.cursorLabel) {
        state = "label";
        text = el.dataset.cursorLabel;
      } else if (el?.matches("input, textarea, select")) state = "text";
      else if (el) state = "link";
      root.current?.setAttribute("data-state", state);
      if (label.current) label.current.textContent = text;
    };
    const hide = () => root.current?.setAttribute("data-visible", "false");

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      html.classList.remove("has-cursor");
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={root} className="cursor pointer-events-none" data-visible="false" data-state="default" aria-hidden="true">
      <div ref={ring} className="cursor-ring">
        <div className="cursor-ring-inner">
          <span ref={label} />
        </div>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
