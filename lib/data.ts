import { client } from "@/sanity/lib/client";
import { CASE_STUDIES_QUERY, HERO_QUERY, PRICES_QUERY, STUDIO_QUERY } from "@/sanity/lib/queries";

import * as builtIn from "./content";
import type { CaseStudy, Hero, Ink, Person, PosterKind, Price, Studio } from "./content";

/** How often a page asks Sanity for changes, in seconds */
const REVALIDATE = 60;

const posterKinds: PosterKind[] = ["glow", "moon", "rays", "stripes", "wheels"];
const inks: Ink[] = ["pink", "yellow", "black", "blue", "red", "orange", "teal"];
const accents = ["#ff4b3e", "#ff6c2f", "#00c2a8"];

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

export async function getHero(): Promise<Hero> {
  const doc = await fromSanity<{ headline?: string; intro?: string } | null>(HERO_QUERY);
  if (!doc || !filled(doc.headline) || !filled(doc.intro)) return builtIn.hero;
  return { headline: doc.headline, intro: doc.intro };
}

type SanityStudio = {
  heading?: string;
  paragraphs?: string[];
  people?: { name?: string; role?: string; line?: string; photoUrl?: string; photoAlt?: string }[];
  address?: string[];
  phone?: string;
  hours?: string;
} | null;

export async function getStudio(): Promise<Studio> {
  const doc = await fromSanity<SanityStudio>(STUDIO_QUERY);
  const paragraphs = strings(doc?.paragraphs);
  if (!doc || !filled(doc.heading) || paragraphs.length === 0) return builtIn.studio;
  // A person without a photo in Sanity keeps the built-in one, if there's a built-in person of that name
  const people: Person[] = (doc.people ?? [])
    .filter((p) => filled(p.name))
    .map((p) => {
      const known = builtIn.studio.people.find((b) => b.name === p.name);
      return {
        name: p.name!,
        role: p.role ?? "",
        line: p.line ?? "",
        photo: p.photoUrl ? `${p.photoUrl}?w=1200&auto=format` : (known?.photo ?? ""),
        photoAlt: p.photoAlt ?? known?.photoAlt ?? "",
      };
    });
  const address = strings(doc.address);
  return {
    heading: doc.heading,
    paragraphs,
    people: people.length ? people : builtIn.studio.people,
    address: address.length ? address : builtIn.studio.address,
    phone: filled(doc.phone) ? doc.phone : builtIn.studio.phone,
    hours: filled(doc.hours) ? doc.hours : builtIn.studio.hours,
  };
}

export async function getPrices(): Promise<Price[]> {
  const docs = await fromSanity<{ title: string; from: string; description: string }[]>(PRICES_QUERY);
  if (!docs?.length) return builtIn.prices;
  return docs.map((d) => ({ title: d.title, from: d.from, description: d.description }));
}

type SanityCaseStudy = Omit<CaseStudy, "poster" | "services" | "accent" | "result"> & {
  accentColor?: string;
  services?: string[];
  result?: string;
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
  // Other colourways for the proofs: the same two inks swapped around, then with black or blue
  const others = inks.filter((k) => k !== one && k !== two);
  const series: [Ink, Ink][] = [
    [others[0], two],
    [one, two === "black" ? "blue" : "black"],
  ];
  return {
    ...d,
    sector: d.sector ?? "",
    year: d.year ?? "",
    result: d.result ?? "",
    services: strings(d.services),
    accent: /^#[0-9a-fA-F]{6}$/.test(d.accentColor ?? "") ? d.accentColor! : accents[i % accents.length],
    poster: { kind, inks: [one, two], words: words.length ? words.slice(0, 2) : [d.client], series },
  };
}

/** Three at most: the site shows a few projects properly rather than a grid of them */
export const MAX_CASE_STUDIES = 3;

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const docs = await fromSanity<SanityCaseStudy[]>(CASE_STUDIES_QUERY);
  if (!docs?.length) return builtIn.caseStudies;
  return docs.slice(0, MAX_CASE_STUDIES).map(toCaseStudy);
}

export async function getCaseStudy(slug: string) {
  const all = await getCaseStudies();
  const index = all.findIndex((c) => c.slug === slug);
  if (index === -1) return null;
  return { study: all[index], next: all[(index + 1) % all.length], index, total: all.length };
}
