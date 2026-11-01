import type { CaseStudy } from "@/lib/content";

import { Poster } from "./Poster";

export type CoverLayout = "fan" | "pair" | "single" | "row";

type Sheet = { x: number; y: number; z: number; r: number; h: number };

// Where the printed posters sit on the client's colour. x and y in % of the cover, h in % of its height.
const arrangements: Record<CoverLayout, Sheet[]> = {
  fan: [
    { x: -24, y: 4, z: 0, r: -9, h: 66 },
    { x: 24, y: 5, z: 0, r: 8, h: 66 },
    { x: 0, y: 0, z: 30, r: -1.5, h: 72 },
  ],
  pair: [
    { x: -15, y: 3, z: 0, r: -6, h: 68 },
    { x: 15, y: -1, z: 30, r: 5, h: 70 },
  ],
  single: [
    { x: 8, y: -3, z: 0, r: 6, h: 62 },
    { x: -4, y: 2, z: 30, r: -3, h: 66 },
  ],
  row: [
    { x: -29, y: 3, z: 0, r: -4, h: 72 },
    { x: 29, y: 4, z: 0, r: 3, h: 72 },
    { x: 0, y: 0, z: 30, r: -1, h: 76 },
  ],
};

/**
 * A case study's cover: its posters printed and laid out over the client's colour, the way a
 * studio would photograph them. An image uploaded in Sanity replaces the whole thing.
 */
export function Cover({ study, layout, idPrefix, className = "" }: { study: CaseStudy; layout: CoverLayout; idPrefix: string; className?: string }) {
  if (study.coverImageUrl) {
    return (
      <div className={`cover ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${study.coverImageUrl}?w=1600&auto=format`}
          alt={study.coverImageAlt ?? ""}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  const sheets = arrangements[layout];
  // The main colourway goes on top; the others are the rest of the series
  const colourways = [...(study.poster.series ?? []), study.poster.inks];
  const ways = colourways.slice(-sheets.length);
  while (ways.length < sheets.length) ways.unshift(study.poster.inks);

  return (
    <div className={`cover ${className}`} style={{ ["--accent" as string]: study.accent } as React.CSSProperties}>
      <div className="cover-stage">
        {sheets.map((s, i) => (
          <div
            key={i}
            className="cover-sheet"
            style={
              {
                "--x": `${s.x}cqw`,
                "--y": `${s.y}cqh`,
                "--z": `${s.z}px`,
                "--r": `${s.r}deg`,
                "--h": `${s.h}cqh`,
              } as React.CSSProperties
            }
          >
            <Poster id={`${idPrefix}-${study.slug}-${i}`} kind={study.poster.kind} inks={ways[i]} words={study.poster.words} />
          </div>
        ))}
      </div>
    </div>
  );
}
