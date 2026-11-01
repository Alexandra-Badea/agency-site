import { defineQuery } from 'next-sanity'

// The opening and studio sections are single documents with fixed ids
export const HERO_QUERY = defineQuery(`*[_id == "hero"][0]{ headline, accentWord, subheadline, availability }`)

export const ABOUT_QUERY = defineQuery(
  `*[_id == "about"][0]{ heading, paragraphs, team[]{ name, role }, facts[]{ label, value }, availabilityHeading, availabilitySubtext }`
)

// Lists only count documents that have everything the page needs
export const SERVICES_QUERY = defineQuery(
  `*[_type == "service" && defined(title) && defined(description) && defined(order)] | order(order asc){ title, description, tags }`
)

export const PROCESS_QUERY = defineQuery(
  `*[_type == "step" && defined(title) && defined(description) && defined(order)] | order(order asc){ title, duration, description }`
)

export const CASE_STUDIES_QUERY = defineQuery(
  `*[_type == "caseStudy" && defined(slug.current) && defined(client) && defined(title) && defined(summary)] | order(order asc){
    "slug": slug.current,
    client,
    sector,
    title,
    year,
    services,
    summary,
    challenge,
    approach,
    outcome,
    results[]{ value, label },
    accentColor,
    posterKind,
    inkOne,
    inkTwo,
    posterWords,
    "coverImageUrl": coverImage.asset->url,
    "coverImageAlt": coverImage.alt
  }`
)
