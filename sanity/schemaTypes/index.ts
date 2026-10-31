import { type SchemaTypeDefinition } from 'sanity'

import about from './about'
import caseStudy from './caseStudy'
import hero from './hero'
import step from './step'
import service from './service'

/** Edited as one document each, with a fixed id, rather than as a list */
export const singletons = ['hero', 'about'] as const

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [hero, caseStudy, service, about, step],
}
