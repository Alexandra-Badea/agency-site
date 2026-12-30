import { defineQuery } from 'next-sanity'

// The opening and studio sections are single documents with fixed ids. Each query asks for the
// fields this version of the site needs, so documents from before the two-person rework (which
// don't have them) are skipped and the built-in content shows until `pnpm seed --replace` is run.
export const HERO_QUERY = defineQuery(`*[_id == "hero" && defined(intro)][0]{ headline, intro }`)

export const STUDIO_QUERY = defineQuery(
  `*[_id == "about" && defined(people)][0]{
    heading,
    paragraphs,
    people[]{ name, role, line, "photoUrl": photo.asset->url, "photoAlt": photo.alt },
    address,
    phone,
    hours
  }`
)

// Lists only count documents that have everything the page needs
export const PRICES_QUERY = defineQuery(
  `*[_type == "service" && defined(title) && defined(from) && defined(description) && defined(order)] | order(order asc){ title, from, description }`
)

export const CASE_STUDIES_QUERY = defineQuery(
  `*[_type == "caseStudy" && defined(slug.current) && defined(client) && defined(title) && defined(problem) && defined(made)] | order(order asc){
    "slug": slug.current,
    client,
    sector,
    title,
    year,
    services,
    problem,
    made,
    result,
    accentColor,
    posterKind,
    inkOne,
    inkTwo,
    posterWords,
    "coverImageUrl": coverImage.asset->url,
    "coverImageAlt": coverImage.alt
  }`
)
