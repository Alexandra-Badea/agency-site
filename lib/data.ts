import { client } from "@/sanity/lib/client";
import { ABOUT_QUERY, CASE_STUDIES_QUERY, HERO_QUERY, PROCESS_QUERY, SERVICES_QUERY } from "@/sanity/lib/queries";

import * as builtIn from "./content";
import type { About, CaseStudy, Hero, Ink, PosterKind, Service, Step } from "./content";

/** How often a page asks Sanity for changes, in seconds */
const REVALIDATE = 60;

const posterKinds: PosterKind[] = ["glow", "moon", "rays", "stripes", "wheels"];
const inks: Ink[] = ["pink", "yellow", "black", "blue", "red", "orange", "teal"];
const accents = ["#ffc21a", "#5a6bff", "#ff4b3e", "#00c2a8", "#ff6c2f"];

/** Fetches from Sanity when it's connected. Anything missing, empty or failing falls back to the built-in copy. */
async function fromSanity<T>(query: string): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, {}, { next: { revalidate: REVALIDATE } });
  } catch (error) {
    console.error("Sanity fetch failed, using the built-in content:", error instanceof Error ? error.message : error);
    return null;
  }
}

const filled = (s: unknown): s is string => typeof s === "string" && s.trim().length > 0;
const strings = (a: unknown): string[] => (Array.isArray(a) ? a.filter(filled) : []);

type SanityHero = { headline?: string; accentWord?: string; subheadline?: string; availability?: string } | null;

export async function getHero(): Promise<Hero> {
  const doc = await fromSanity<SanityHero>(HERO_QUERY);
  if (!doc || !filled(doc.headline) || !filled(doc.subheadline)) return builtIn.hero;
  return { headline: doc.headline, accent: doc.accentWord ?? "", subheadline: doc.subheadline, availability: doc.availability ?? "" };
}

type SanityAbout = {
  heading?: string;
  paragraphs?: string[];
  team?: { name?: string; role?: string }[];
  facts?: { label?: string; value?: string }[];
  availabilityHeading?: string;
  availabilitySubtext?: string;
} | null;

export async function getAbout(): Promise<About> {
  const doc = await fromSanity<SanityAbout>(ABOUT_QUERY);
  const paragraphs = strings(doc?.paragraphs);
  if (!doc || !filled(doc.heading) || paragraphs.length === 0) return builtIn.about;
  return {
    heading: doc.heading,
    paragraphs,
    team: (doc.team ?? []).filter((p) => filled(p.name)).map((p) => ({ name: p.name!, role: p.role ?? "" })),
    facts: (doc.facts ?? [])
      .filter((f) => filled(f.label) && filled(f.value))
      .map((f) => ({ label: f.label!, value: f.value! })),
    availabilityHeading: doc.availabilityHeading ?? "",
    availabilityText: doc.availabilitySubtext ?? "",
  };
}

export async function getServices(): Promise<Service[]> {
  const docs = await fromSanity<{ title: string; description: string; tags?: string[] }[]>(SERVICES_QUERY);
  if (!docs?.length) return builtIn.services;
  return docs.map((d) => ({ title: d.title, description: d.description, tags: strings(d.tags) }));
}

export async function getProcess(): Promise<Step[]> {
  const docs = await fromSanity<{ title: string; duration?: string; description: string }[]>(PROCESS_QUERY);
  if (!docs?.length) return builtIn.process;
  return docs.map((d) => ({ title: d.title, duration: d.duration ?? "", description: d.description }));
}

type SanityCaseStudy = Omit<CaseStudy, "poster" | "services" | "results" | "accent"> & {
  accentColor?: string;
  services?: string[];
  results?: { value?: string; label?: string }[];
  posterKind?: string;
  inkOne?: string;
  inkTwo?: string;
  posterWords?: string[];
};

function toCaseStudy(d: SanityCaseStudy, i: number): CaseStudy {
  const kind = posterKinds.includes(d.posterKind as PosterKind) ? (d.posterKind as PosterKind) : posterKinds[i % posterKinds.length];
  const one = inks.includes(d.inkOne as Ink) ? (d.inkOne as Ink) : "pink";
  let two = inks.includes(d.inkTwo as Ink) ? (d.inkTwo as Ink) : "black";
  if (two === one) two = one === "black" ? "pink" : "black";
  const words = strings(d.posterWords);
  // Other colourways for the series: the same two inks swapped around, then with black or blue
  const others = inks.filter((k) => k !== one && k !== two);
  const series: [Ink, Ink][] = [
    [others[0], two],
    [one, two === "black" ? "blue" : "black"],
  ];
  return {
    ...d,
    sector: d.sector ?? "",
    year: d.year ?? "",
    challenge: d.challenge ?? "",
    approach: d.approach ?? "",
    outcome: d.outcome ?? "",
    services: strings(d.services),
    results: (d.results ?? []).filter((r) => filled(r.value) && filled(r.label)).map((r) => ({ value: r.value!, label: r.label! })),
    accent: /^#[0-9a-fA-F]{6}$/.test(d.accentColor ?? "") ? d.accentColor! : accents[i % accents.length],
    poster: { kind, inks: [one, two], words: words.length ? words.slice(0, 2) : [d.client], series },
  };
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const docs = await fromSanity<SanityCaseStudy[]>(CASE_STUDIES_QUERY);
  if (!docs?.length) return builtIn.caseStudies;
  return docs.map(toCaseStudy);
}

export async function getCaseStudy(slug: string) {
  const all = await getCaseStudies();
  const index = all.findIndex((c) => c.slug === slug);
  if (index === -1) return null;
  return { study: all[index], next: all[(index + 1) % all.length], index, total: all.length };
}
