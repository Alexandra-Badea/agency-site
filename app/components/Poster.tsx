import type { Ink, PosterKind } from "@/lib/content";

/*
 * A two-colour risograph poster for each case study, drawn in SVG so it stays sharp at any size.
 * Ink A and ink B are separate layers that multiply where they overlap, and ink B is printed
 * a few pixels out of register, like a real riso pass.
 */

const INK: Record<Ink, string> = { pink: "#ff48b0", yellow: "#ffe800", black: "#231f20" };
const W = 400;
const H = 500;
const TEXT_X = 34;
const TEXT_W = W - TEXT_X * 2;

// Advance widths of Archivo at weight 900, in em, at its narrowest (62%) and widest (125%) settings
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ0123456789 -.&'";
const NARROW = [0.53, 0.498, 0.513, 0.509, 0.462, 0.402, 0.543, 0.513, 0.263, 0.453, 0.51, 0.432, 0.705, 0.518, 0.554, 0.485, 0.554, 0.509, 0.469, 0.475, 0.503, 0.49, 0.729, 0.5, 0.481, 0.475, 0.53, 0.554, 0.503, 0.444, 0.371, 0.427, 0.44, 0.435, 0.437, 0.445, 0.396, 0.432, 0.445, 0.11, 0.24, 0.222, 0.566, 0.213];
const WIDE = [0.954, 0.93, 0.939, 0.933, 0.86, 0.807, 1.012, 1.009, 0.395, 0.764, 0.988, 0.786, 1.178, 1.007, 1.008, 0.865, 1.008, 0.943, 0.882, 0.877, 0.989, 0.938, 1.23, 0.961, 0.966, 0.877, 0.954, 1.008, 0.989, 0.811, 0.731, 0.809, 0.813, 0.819, 0.813, 0.815, 0.755, 0.828, 0.815, 0.29, 0.416, 0.381, 1.065, 0.324];

/** Picks the width (and if needed a smaller size) that makes a word fill the poster from edge to edge */
function fitWord(word: string, maxSize: number) {
  let narrow = 0;
  let wide = 0;
  for (const ch of word) {
    const i = CHARS.indexOf(ch);
    narrow += i < 0 ? 0.5 : NARROW[i];
    wide += i < 0 ? 0.9 : WIDE[i];
  }
  const size = Math.min(maxSize, TEXT_W / narrow);
  const t = (TEXT_W / size - narrow) / (wide - narrow);
  const stretch = Math.round(Math.max(62, Math.min(125, 62 + t * 63)));
  // When the width lands inside the font's range the word already fits; only nudge the last few pixels
  const exact = t >= 0 && t <= 1;
  return { size, stretch, exact };
}

function Words({ words, color }: { words: string[]; color: string }) {
  const lines = words.slice(0, 2).map((w) => w.toUpperCase());
  const two = lines.length > 1;
  const maxSize = two ? 104 : 150;
  const bottom = H - 30;
  const lineGap = two ? 0.9 : 0;
  return (
    <g fill={color}>
      {lines.map((line, i) => {
        const { size, stretch, exact } = fitWord(line, maxSize);
        const baseline = two && i === 0 ? bottom - maxSize * lineGap : bottom;
        return (
          <text
            key={i}
            x={TEXT_X}
            y={baseline}
            fontSize={size}
            style={{ fontFamily: "var(--font-archivo), Arial Narrow, sans-serif", fontWeight: 900, fontStretch: `${stretch}%` }}
            {...(exact ? { textLength: TEXT_W, lengthAdjust: "spacingAndGlyphs" } : {})}
          >
            {line}
          </text>
        );
      })}
    </g>
  );
}

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const ring = (cx: number, cy: number, inner: number, outer: number) => `${circle(cx, cy, outer)}${circle(cx, cy, inner)}`;

type Layers = { a: React.ReactNode; b: React.ReactNode; wordsOn?: "a" | "b" };

function shapes(kind: PosterKind, id: string, a: string, b: string, dots: (ink: "a" | "b", size: "lg" | "sm") => string): Layers {
  switch (kind) {
    case "glow":
      return {
        a: (
          <>
            <circle cx={200} cy={196} r={98} fill={a} />
            <path d={ring(200, 196, 98, 142)} fill={dots("a", "lg")} fillRule="evenodd" />
            <path d={ring(200, 196, 142, 192)} fill={dots("a", "sm")} fillRule="evenodd" />
          </>
        ),
        b: (
          <>
            <rect x={132} y={168} width={136} height={56} rx={4} fill="none" stroke={b} strokeWidth={6} />
            <text x={200} y={205} textAnchor="middle" fontSize={24} fill={b} style={{ fontFamily: "var(--font-archivo), sans-serif", fontWeight: 800, fontStretch: "125%", letterSpacing: "0.06em" }}>
              OFFEN
            </text>
            <text x={34} y={58} fontSize={17} fill={b} style={{ fontFamily: "var(--font-archivo), sans-serif", fontWeight: 700, fontStretch: "125%", letterSpacing: "0.08em" }}>
              Nº 44
            </text>
            <text x={366} y={58} textAnchor="end" fontSize={17} fill={b} style={{ fontFamily: "var(--font-archivo), sans-serif", fontWeight: 700, fontStretch: "125%", letterSpacing: "0.08em" }}>
              24 H
            </text>
          </>
        ),
      };
    case "moon":
      return {
        a: (
          <>
            <mask id={`${id}-crescent`}>
              <circle cx={268} cy={132} r={76} fill="#fff" />
              <circle cx={236} cy={112} r={66} fill="#000" />
            </mask>
            <circle cx={268} cy={132} r={76} fill={a} mask={`url(#${id}-crescent)`} />
            <rect x={0} y={300} width={W} height={56} fill={dots("a", "lg")} />
          </>
        ),
        b: (
          <>
            <rect x={0} y={0} width={W} height={262} fill={dots("b", "sm")} />
            <path
              d={`M34 266h332v26H34Z${Array.from({ length: 9 }, (_, i) => `M${50 + i * 35} 273h20v10h-20Z`).join("")}`}
              fill={b}
              fillRule="evenodd"
            />
            <rect x={0} y={294} width={W} height={4} fill={b} />
          </>
        ),
      };
    case "rays": {
      const apex = { x: 200, y: -60 };
      const rays = Array.from({ length: 7 }, (_, i) => {
        const from = ((-44 + i * 13) * Math.PI) / 180;
        const to = from + (6.5 * Math.PI) / 180;
        const L = 640;
        return `M${apex.x} ${apex.y}L${apex.x + L * Math.sin(from)} ${apex.y + L * Math.cos(from)}L${apex.x + L * Math.sin(to)} ${apex.y + L * Math.cos(to)}Z`;
      }).join("");
      return {
        a: <circle cx={200} cy={200} r={140} fill={a} />,
        b: (
          <>
            <clipPath id={`${id}-beam`}>
              <rect width={W} height={292} />
            </clipPath>
            <path d={rays} fill={b} clipPath={`url(#${id}-beam)`} />
            <rect x={0} y={0} width={W} height={40} fill={b} />
          </>
        ),
      };
    }
    case "stripes": {
      const heights = [3, 9, 3, 15, 4, 6, 22, 3, 11, 3, 7, 3, 17, 4, 9, 3];
      let y = 44;
      const bars = heights.map((h, i) => {
        const bar = <rect key={i} x={0} y={y} width={W} height={h} fill={b} />;
        y += h + 9;
        return bar;
      });
      return {
        a: <path d={ring(200, 200, 18, 158)} fill={a} fillRule="evenodd" />,
        b: (
          <>
            {bars}
            <text x={366} y={30} textAnchor="end" fontSize={15} fill={b} style={{ fontFamily: "var(--font-archivo), sans-serif", fontWeight: 700, fontStretch: "125%", letterSpacing: "0.08em" }}>
              128 BPM
            </text>
          </>
        ),
      };
    }
    case "wheels": {
      const spokes = (cx: number, cy: number) =>
        Array.from({ length: 8 }, (_, i) => {
          const t = (i * Math.PI) / 8;
          return `M${cx - 62 * Math.cos(t)} ${cy - 62 * Math.sin(t)}L${cx + 62 * Math.cos(t)} ${cy + 62 * Math.sin(t)}`;
        }).join("");
      return {
        a: (
          <>
            <path d={`${ring(118, 230, 60, 84)}${ring(284, 230, 60, 84)}`} fill={a} fillRule="evenodd" />
            <rect x={0} y={326} width={W} height={30} fill={dots("a", "lg")} />
          </>
        ),
        b: (
          <>
            <path d={`${spokes(118, 230)}${spokes(284, 230)}`} stroke={b} strokeWidth={2} />
            <path
              d="M118 230L198 230L176 150ZM176 150L262 150L198 230M262 150L284 230M160 140h38M262 150l-8-26 24-6"
              fill="none"
              stroke={b}
              strokeWidth={9}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <circle cx={118} cy={230} r={8} fill={b} />
            <circle cx={284} cy={230} r={8} fill={b} />
            <circle cx={198} cy={230} r={11} fill={b} />
          </>
        ),
      };
    }
  }
}

export function Poster({
  id,
  kind,
  inks,
  words,
  label,
  className = "",
}: {
  /** Unique on the page; used for the halftone patterns */
  id: string;
  kind: PosterKind;
  inks: [Ink, Ink];
  words: string[];
  /** Leave out when the poster sits next to text that already says what it is */
  label?: string;
  className?: string;
}) {
  const a = INK[inks[0]];
  const b = INK[inks[1]];
  const dots = (ink: "a" | "b", size: "lg" | "sm") => `url(#${id}-${ink}-${size})`;
  const layers = shapes(kind, id, a, b, dots);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`poster block h-auto w-full ${className}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <defs>
        {(["a", "b"] as const).map((ink) =>
          (["lg", "sm"] as const).map((size) => (
            <pattern
              key={`${ink}-${size}`}
              id={`${id}-${ink}-${size}`}
              width={7}
              height={7}
              patternUnits="userSpaceOnUse"
              patternTransform={`rotate(${ink === "a" ? 15 : 45})`}
            >
              <circle cx={3.5} cy={3.5} r={size === "lg" ? 2.5 : 1.35} fill={ink === "a" ? a : b} />
            </pattern>
          )),
        )}
        <pattern id={`${id}-grain`} width={180} height={180} patternUnits="userSpaceOnUse">
          <image href="/grain.png" width={180} height={180} />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="#f8f7f3" />
      <g data-ink="a">
        {layers.a}
        {layers.wordsOn === "a" && <Words words={words} color={a} />}
      </g>
      <g data-ink="b" transform="translate(2.5 -1.5)">
        {layers.b}
        {layers.wordsOn !== "a" && <Words words={words} color={b} />}
      </g>
      <rect width={W} height={H} fill={`url(#${id}-grain)`} />
    </svg>
  );
}
