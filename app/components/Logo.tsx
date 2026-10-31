/** Two inks overlapping: the studio's mark. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 28" className={className} aria-hidden="true">
      <circle cx={14} cy={14} r={12} fill="#ff48b0" />
      <circle cx={26} cy={14} r={12} fill="#ffe800" />
      {/* Where the two inks overlap, drawn rather than blended so the mark works on any background */}
      <path d="M20 3.61A12 12 0 0 1 20 24.39A12 12 0 0 1 20 3.61Z" fill="#ff4200" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark className="h-7 w-10" />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className="font-display text-[1.75rem] leading-none">Nova</span>
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] [font-stretch:125%]">Studio</span>
      </span>
    </span>
  );
}
