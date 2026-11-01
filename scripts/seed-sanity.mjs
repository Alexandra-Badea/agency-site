/*
 * Loads the built-in content (lib/content.ts) into Sanity, so the studio starts with everything
 * the site already shows.
 *
 *   pnpm seed             adds or updates the documents (fixed ids, so running it twice is safe)
 *   pnpm seed --replace   also deletes older documents of these types first
 *   pnpm seed --dry-run   prints what it would write and stops
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_API_WRITE_TOKEN
 * (an Editor token from sanity.io/manage), in .env.local or the environment. Node 22.18 or newer.
 */
import { createClient } from "next-sanity";

import { about, caseStudies, hero, process as steps, services } from "../lib/content.ts";

const replace = process.argv.includes("--replace");
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const key = (i) => `k${i}`;

const docs = [
  { _id: "hero", _type: "hero", headline: hero.headline, accentWord: hero.accent, subheadline: hero.subheadline, availability: hero.availability },
  {
    _id: "about",
    _type: "about",
    heading: about.heading,
    paragraphs: about.paragraphs,
    team: about.team.map((p, i) => ({ _key: key(i), _type: "person", ...p })),
    facts: about.facts.map((f, i) => ({ _key: key(i), _type: "fact", ...f })),
    availabilityHeading: about.availabilityHeading,
    availabilitySubtext: about.availabilityText,
  },
  ...services.map((s, i) => ({ _id: `service-${slugify(s.title)}`, _type: "service", ...s, order: i + 1 })),
  ...steps.map((s, i) => ({ _id: `step-${i + 1}`, _type: "step", ...s, order: i + 1 })),
  ...caseStudies.map((c, i) => ({
    _id: `caseStudy-${c.slug}`,
    _type: "caseStudy",
    client: c.client,
    slug: { _type: "slug", current: c.slug },
    sector: c.sector,
    title: c.title,
    year: c.year,
    services: c.services,
    summary: c.summary,
    order: i + 1,
    challenge: c.challenge,
    approach: c.approach,
    outcome: c.outcome,
    results: c.results.map((r, j) => ({ _key: key(j), _type: "result", ...r })),
    accentColor: c.accent,
    posterKind: c.poster.kind,
    inkOne: c.poster.inks[0],
    inkTwo: c.poster.inks[1],
    posterWords: c.poster.words,
  })),
];

if (process.argv.includes("--dry-run")) {
  docs.forEach((d) => console.log(`${d._type.padEnd(10)} ${d._id}`));
  console.log(`${docs.length} documents. Nothing was written.`);
  process.exit(0);
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET or SANITY_API_WRITE_TOKEN. See the README.");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2026-06-10", useCdn: false, perspective: "raw" });
const tx = client.transaction();

if (replace) {
  // Everything of these types except what's about to be written, drafts included ("process" was the old name for steps)
  const keep = new Set(docs.map((d) => d._id));
  const old = await client.fetch(`*[_type in ["hero", "about", "service", "step", "process", "caseStudy"]]._id`);
  const stale = old.filter((id) => !keep.has(id.replace(/^drafts\./, "")) || id.startsWith("drafts."));
  stale.forEach((id) => tx.delete(id));
  console.log(`Deleting ${stale.length} older document${stale.length === 1 ? "" : "s"}.`);
}

docs.forEach((d) => tx.createOrReplace(d));
await tx.commit();
console.log(`Wrote ${docs.length} documents to ${projectId}/${dataset}.`);
