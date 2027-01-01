/*
 * Loads the built-in content (lib/content.ts) into Sanity, so the studio starts with everything
 * the site already shows. Run it with --replace once after the two-person rework: it clears out the
 * old agency's case studies, services and process steps.
 *
 *   pnpm seed             adds or updates the documents (fixed ids, so running it twice is safe)
 *   pnpm seed --replace   also deletes older documents of these types first
 *   pnpm seed --dry-run   prints what it would write and stops
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_API_WRITE_TOKEN
 * (an Editor token from sanity.io/manage), in .env.local or the environment. Node 22.18 or newer.
 */
import { createClient } from "next-sanity";

import { caseStudies, hero, prices, studio } from "../lib/content.ts";

const replace = process.argv.includes("--replace");
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const key = (i) => `k${i}`;

// The photos stay in the site's own files (public/studio/) until real ones are uploaded in the studio
const docs = [
  { _id: "hero", _type: "hero", headline: hero.headline, intro: hero.intro },
  {
    _id: "about",
    _type: "about",
    heading: studio.heading,
    paragraphs: studio.paragraphs,
    people: studio.people.map((p, i) => ({ _key: key(i), _type: "person", name: p.name, role: p.role, line: p.line })),
    address: studio.address,
    phone: studio.phone,
    hours: studio.hours,
  },
  ...prices.map((p, i) => ({ _id: `service-${slugify(p.title)}`, _type: "service", ...p, order: i + 1 })),
  ...caseStudies.map((c, i) => ({
    _id: `caseStudy-${c.slug}`,
    _type: "caseStudy",
    client: c.client,
    slug: { _type: "slug", current: c.slug },
    sector: c.sector,
    title: c.title,
    year: c.year,
    services: c.services,
    order: i + 1,
    problem: c.problem,
    made: c.made,
    result: c.result,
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
  // Everything of these types except what's about to be written, drafts included. "step" and "process"
  // were the old process section, which the site no longer has.
  const keep = new Set(docs.map((d) => d._id));
  const old = await client.fetch(`*[_type in ["hero", "about", "service", "step", "process", "caseStudy"]]._id`);
  const stale = old.filter((id) => !keep.has(id.replace(/^drafts\./, "")) || id.startsWith("drafts."));
  stale.forEach((id) => tx.delete(id));
  console.log(`Deleting ${stale.length} older document${stale.length === 1 ? "" : "s"}.`);
}

docs.forEach((d) => tx.createOrReplace(d));
await tx.commit();
console.log(`Wrote ${docs.length} documents to ${projectId}/${dataset}.`);
