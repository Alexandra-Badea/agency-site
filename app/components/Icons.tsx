/** Arrows drawn as icons, since neither typeface has them */
export function Arrow({ dir = "right", className = "" }: { dir?: "right" | "left" | "up" | "down" | "up-right"; className?: string }) {
  const rotate = { right: 0, down: 90, left: 180, up: -90, "up-right": -45 }[dir];
  return (
    <svg viewBox="0 0 16 16" className={`h-[1em] w-[1em] shrink-0 ${className}`} aria-hidden="true" style={{ transform: `rotate(${rotate}deg)` }}>
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}
