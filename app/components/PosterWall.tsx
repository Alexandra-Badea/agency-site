"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { setSmoothScroll } from "@/lib/smooth-scroll";

import { Arrow } from "./Icons";

/*
 * The opening: one wall in one street, filmed from one spot. Scrolling plays it as a film of still
 * frames drawn on a canvas (frame = progress × (frames − 1)), while posters are pasted up one over
 * another and the day goes from morning to dusk. The last poster pasted is the newest project, and
 * clicking it opens the case study.
 *
 * public/wall/land/ is for wide screens, public/wall/port/ for phones held upright; each screen only
 * downloads its own. To use new footage: put frame_0001.webp … in the folders, set the counts in
 * FRAMES (and SCENES, if the shots change length) and raise V, since the frames are cached for 30 days.
 * The shot list is docs/poster-wall-frames.md.
 */
const V = 1;
const FRAMES = {
  // box: where the newest poster is in the last frame; clear: left of this the wall has no posters
  land: { n: 144, w: 1600, h: 900, box: [620, 180, 360, 510], clear: 505 },
  port: { n: 144, w: 810, h: 1440, box: [205, 390, 400, 566], clear: 0 },
} as const;
type Set = keyof typeof FRAMES;
/** The first frame of each shot (0-based): bare wall, paste, first poster, layers, torn corner, dusk */
const SCENES = [0, 20, 41, 74, 106, 128];
/** The last part of the scroll, where the last frame holds still while the newest project comes in */
const HOLD = 0.12;
const LAST = 144;

const url = (set: Set, i: number) => `/wall/${set}/frame_${String(i + 1).padStart(4, "0")}.webp?v=${V}`;
const fade = (x: number, a: number, b: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));

export type WallProps = {
  headline: string;
  intro: string;
  /** For example "Posters from £600." */
  priceLine: string;
  /** What each shot is called on the counter */
  sceneNames: string[];
  /** The newest project, which is the last poster pasted */
  newest: { href: string; client: string; title: string };
};

export function PosterWall({ headline, intro, priceLine, sceneNames, newest }: WallProps) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const stillPort = useRef<HTMLSourceElement>(null);
  const hotspot = useRef<HTMLAnchorElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const sceneName = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Held here, not read from the refs later: a scroll can still arrive while the page is being left
    const el = section.current!;
    const cv = canvas.current!;
    const link = hotspot.current!;
    const counterEl = counter.current!;
    const nameEl = sceneName.current!;
    const bar = progress.current!;
    const ctx = cv.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const beats = [...el.querySelectorAll<HTMLElement>("[data-beat]")];
    const hint = el.querySelector<HTMLElement>(".wall-hint");

    const pickSet = (): Set => (innerHeight > innerWidth * 1.05 ? "port" : "land");

    // Where the newest poster is on the screen, so the link sits exactly over it
    const placeHotspot = (set: Set) => {
      const { w: fw, h: fh, box, clear } = FRAMES[set];
      const cw = el.clientWidth;
      const ch = cv.clientHeight || innerHeight;
      const s = Math.max(cw / fw, ch / fh);
      const ox = (cw - fw * s) / 2;
      const oy = (ch - fh * s) / 2;
      const a = link;
      a.style.left = `${box[0] * s + ox}px`;
      a.style.top = `${box[1] * s + oy}px`;
      a.style.width = `${box[2] * s}px`;
      a.style.height = `${box[3] * s}px`;
      // the words beside the posters stop where the first poster starts
      el.style.setProperty("--clear", `${Math.round(clear * s + ox)}px`);
    };

    const showBeat = (b: HTMLElement, o: number) => {
      b.style.opacity = o.toFixed(3);
      b.style.visibility = o > 0.01 ? "visible" : "hidden";
    };

    // With motion turned off: no film, just the finished wall at dusk with the newest project
    if (reduced || !ctx) {
      el.dataset.film = "still";
      const last = (set: Set) => url(set, LAST - 1);
      stillPort.current!.srcset = last("port");
      still.current!.src = last("land");
      beats.forEach((b) => showBeat(b, b.dataset.beat === "0" || b.dataset.beat === "last" ? 1 : 0));
      const onResize = () => placeHotspot(pickSet());
      onResize();
      addEventListener("resize", onResize);
      return () => removeEventListener("resize", onResize);
    }

    el.dataset.film = "on";
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
    setSmoothScroll(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let set: Set = pickSet();
    let imgs: (HTMLImageElement | undefined)[] = [];
    let gen = 0;
    let want = 0;
    let shown = -1;
    let shownW = 0;
    let visible = true;
    let queued = false;

    // First the first frame, then every 8th (so a fast scroll always has one close by), then the rest.
    // Phones and data savers get every other frame, which is still smooth at this scroll length.
    const load = () => {
      const { n } = FRAMES[set];
      const my = ++gen;
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      const step = set === "port" || conn?.saveData ? 2 : 1;
      const order = [0];
      for (let i = 8; i < n; i += 8) order.push(i);
      order.push(n - 1);
      for (let i = step; i < n - 1; i += step) if (!order.includes(i)) order.push(i);
      imgs = new Array(n);
      let next = 0;
      const one = () => {
        if (next >= order.length || my !== gen) return;
        const i = order[next++];
        const im = new Image();
        im.decoding = "async";
        im.src = url(set, i);
        im.decode()
          .then(() => {
            if (my !== gen) return;
            imgs[i] = im;
            if (shown < 0 || i === want || Math.abs(i - want) < Math.abs(shown - want)) ask();
          })
          .catch(() => {})
          .finally(one);
      };
      for (let k = 0; k < 6; k++) one();
    };

    const nearest = (k: number) => {
      for (let d = 0; d < imgs.length; d++) {
        if (imgs[k - d]) return k - d;
        if (imgs[k + d]) return k + d;
      }
      return -1;
    };

    const paint = () => {
      queued = false;
      const k = nearest(want);
      if (k < 0 || (k === shown && shownW === cv.width)) return;
      const im = imgs[k]!;
      const s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight);
      const w = im.naturalWidth * s;
      const h = im.naturalHeight * s;
      ctx.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
      if (shown < 0) el.dataset.drawn = "true";
      shown = k;
      shownW = cv.width;
    };

    const ask = () => {
      if (!queued && visible) {
        queued = true;
        requestAnimationFrame(paint);
      }
    };

    const fit = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      const next = pickSet();
      if (next !== set || imgs.length === 0) {
        set = next;
        shown = -1;
        load();
      }
      shownW = 0;
      placeHotspot(set);
      ask();
    };

    const update = (P: number) => {
      const { n } = FRAMES[set];
      const p = Math.min(1, P / (1 - HOLD));
      const hold = fade(P, 1 - HOLD, 1);
      const at = p * (n - 1);
      want = Math.round(at);
      ask();
      let scene = SCENES.length - 1;
      while (scene > 0 && SCENES[scene] > at) scene--;
      for (const b of beats) {
        const which = b.dataset.beat;
        const o =
          which === "0"
            ? 1 - fade(at, 12, 19)
            : which === "2"
              ? fade(at, 44, 48) * (1 - fade(at, 67, 73))
              : which === "4"
                ? fade(at, 109, 112) * (1 - fade(at, 123, 127))
                : fade(hold, 0.05, 0.45);
        showBeat(b, o);
      }
      if (hint) hint.style.opacity = (1 - fade(at, 1, 6)).toFixed(3);
      counterEl.textContent = `${String(scene + 1).padStart(2, "0")} / ${String(SCENES.length).padStart(2, "0")}`;
      nameEl.textContent = sceneNames[scene] ?? "";
      bar.style.transform = `scaleX(${P.toFixed(4)})`;
      // The poster only becomes a link once it's up and the wall has stopped
      link.dataset.live = String(hold > 0.05);
      link.tabIndex = hold > 0.05 ? 0 : -1;
    };

    fit();
    const state = { p: 0 };
    const tween = gsap.to(state, {
      p: 1,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true },
      onUpdate: () => update(state.p),
    });
    update(0);

    // Nothing to draw while the wall is off the screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) ask();
    });
    io.observe(el);

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        fit();
        ScrollTrigger.refresh();
        update(state.p);
      }, 120);
    };
    addEventListener("resize", onResize);

    return () => {
      gen++;
      clearTimeout(rt);
      removeEventListener("resize", onResize);
      io.disconnect();
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setSmoothScroll(null);
      delete el.dataset.film;
      delete el.dataset.drawn;
    };
  }, [sceneNames]);

  return (
    <section ref={section} id="wall" className="wall" aria-labelledby="wall-title">
      <div className="wall-stage">
        {/* The first frame as an ordinary picture, so the wall shows with the first paint */}
        <picture>
          <source ref={stillPort} media="(max-aspect-ratio: 20/21)" srcSet={url("port", 0)} />
          <img ref={still} src={url("land", 0)} alt="" className="wall-still" fetchPriority="high" decoding="async" />
        </picture>
        <canvas ref={canvas} className="wall-canvas" aria-hidden="true" />
        <div className="wall-scrim" aria-hidden="true" />

        <div className="wall-words">
          <h1 id="wall-title" data-beat="0" className="wall-beat display">
            {headline}
          </h1>
          <p data-beat="2" className="wall-beat wall-line display">
            {intro}
          </p>
          <p data-beat="4" className="wall-beat wall-line display">
            {priceLine}
          </p>
          <div data-beat="last" className="wall-beat wall-last">
            <p className="eyebrow">Newest project</p>
            <p className="display mt-4 text-[clamp(1.9rem,2.9vw,3.5rem)]">{newest.client}</p>
            <p className="mt-3 max-w-[30ch] text-[1.05rem] text-bone/85">{newest.title}</p>
            <Link href={newest.href} className="btn btn-lime mt-7">
              Read the case study <Arrow />
            </Link>
          </div>
        </div>

        <Link
          ref={hotspot}
          href={newest.href}
          className="wall-hotspot"
          data-live="false"
          data-cursor-label="Open"
          tabIndex={-1}
          aria-label={`${newest.client}: read the case study`}
        />

        <p className="wall-caption label" aria-hidden="true">
          <span ref={counter} className="text-lime">
            01 / 06
          </span>{" "}
          <span ref={sceneName}>{sceneNames[0]}</span>
        </p>
        <p className="wall-hint label" aria-hidden="true">
          Scroll
        </p>
        <span className="wall-progress" aria-hidden="true">
          <span ref={progress} />
        </span>
      </div>
    </section>
  );
}
