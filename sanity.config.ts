'use client'

/**
 * The Sanity Studio that's mounted on the /studio route
 */

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { apiVersion, dataset, projectId } from './sanity/env'
import { schema, singletons } from './sanity/schemaTypes'
import { structure } from './sanity/structure'

const isSingleton = (type: string) => (singletons as readonly string[]).includes(type)

export default defineConfig({
  basePath: '/studio',
  title: 'Nova Studio',
  // The studio page shows a setup note instead when these are missing
  projectId: projectId || 'not-configured',
  dataset: dataset || 'production',
  schema: {
    ...schema,
    // The opening and studio sections are single documents: no "new document" for them
    templates: (templates) => templates.filter(({ schemaType }) => !isSingleton(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      isSingleton(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
})
