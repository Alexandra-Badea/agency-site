/*
 * Draws the four posters that go up on the poster wall as flat PNGs, 2000 × 2830 (50 × 70.7 cm paper):
 * the three case studies' posters with a strip of small print under them, and a stranger's gig flyer.
 * These are what the wall's frames are made from (see docs/poster-wall-frames.md): the stand-in frames
 * use them directly, and the real footage should have them composited onto the paper.
 *
 *   pnpm poster-art          writes docs/poster-wall/poster_*.png
 *
 * Needs Chromium for Playwright once: pnpm exec playwright install chromium
 */
import { readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

import { chromium } from "playwright";
import { renderToStaticMarkup } from "react-dom/server";

import { Poster } from "../../app/components/Poster";
import { caseStudies, type CaseStudy, type Ink } from "../../lib/content";

// Run from the repository root, as `pnpm poster-art` does
const root = process.cwd();
const out = join(root, "docs/poster-wall");

// The same inks as Poster.tsx
const INK: Record<Ink, string> = {
  pink: "#ff48b0",
  yellow: "#ffe800",
  black: "#231f20",
  blue: "#3255a4",
  red: "#f15060",
  orange: "#ff6c2f",
  teal: "#00838a",
};

/** The small print under each poster, as it would be on the street */
const smallPrint: Record<string, [string, string]> = {
  "kiln-street-cinema": ["This week · Wed to Fri 7.30pm · £6", "Kiln Street Cinema · Leyton E10"],
  "spoke-and-mend": ["Puncture £12 · Service £45", "Book online · Spoke &amp; Mend E5"],
  "slack-water-records": ["SW014 · Out Friday", "Slack Water Records"],
};

const font = readFileSync(join(root, "app/fonts/archivo.woff2")).toString("base64");
const page = (body: string, background = "#f8f7f3") => `<!doctype html><html><head><style>
@font-face { font-family: "Archivo"; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 100 900; font-stretch: 62% 125%; }
:root { --font-archivo: "Archivo"; }
html, body { margin: 0; width: 400px; height: 566px; overflow: hidden; background: ${background}; }
.poster [data-ink] { mix-blend-mode: multiply; }
.sheet { position: relative; width: 400px; height: 566px; }
.sheet svg { display: block; width: 400px; height: 500px; }
.print { position: absolute; left: 34px; right: 34px; top: 506px; border-top: 3px solid currentColor; padding-top: 9px;
  font: 700 12.5px/1.45 "Archivo"; font-stretch: 112%; letter-spacing: 0.07em; text-transform: uppercase; mix-blend-mode: multiply; }
.print p { margin: 0; display: flex; justify-content: space-between; white-space: nowrap; }
</style></head><body>${body}</body></html>`;

function posterSheet(study: CaseStudy) {
  const svg = renderToStaticMarkup(<Poster id={`wall-${study.slug}`} kind={study.poster.kind} inks={study.poster.inks} words={study.poster.words} />);
  const [one, two] = smallPrint[study.slug] ?? [study.client, study.year];
  return page(
    `<div class="sheet">${svg}<div class="print" style="color:${INK[study.poster.inks[1]]}"><p><span>${one}</span></p><p><span>${two}</span><span>${study.year}</span></p></div></div>`,
  );
}

/** Someone else's flyer: black on fluorescent pink, set fast */
const flyer = page(
  `<div class="sheet" style="color:#231f20;font-family:Archivo;text-transform:uppercase">
    <div style="position:absolute;left:26px;right:26px;top:26px;font:800 15px/1 Archivo;font-stretch:125%;letter-spacing:.12em;display:flex;justify-content:space-between"><span>Live</span><span>Fri 9pm</span></div>
    <div style="position:absolute;left:22px;top:58px;font:900 128px/.82 Archivo;font-stretch:62%;letter-spacing:-.01em">Dog<br>house<br>Choir</div>
    <div style="position:absolute;left:26px;right:26px;top:400px;height:3px;background:#231f20"></div>
    <div style="position:absolute;left:26px;top:418px;font:800 30px/1.05 Archivo;font-stretch:100%">+ Wet Paint<br>+ DJs till late</div>
    <div style="position:absolute;left:26px;right:26px;bottom:26px;font:700 14px/1.3 Archivo;font-stretch:110%;letter-spacing:.06em;display:flex;justify-content:space-between"><span>£5 on the door</span><span>No guestlist</span></div>
  </div>`,
  "#ff48b0",
);

async function main() {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const tab = await browser.newPage({ viewport: { width: 400, height: 566 }, deviceScaleFactor: 5 });
  const jobs: [string, string][] = [
    ...caseStudies.map((s) => [`poster_${s.slug}.png`, posterSheet(s)] as [string, string]),
    ["poster_gig-flyer.png", flyer],
  ];
  for (const [name, html] of jobs) {
    await tab.setContent(html);
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: join(out, name), clip: { x: 0, y: 0, width: 400, height: 566 } });
    console.log(`docs/poster-wall/${name}`);
  }
  await browser.close();
}

main();
