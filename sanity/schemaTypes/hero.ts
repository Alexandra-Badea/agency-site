import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Opening',
  type: 'document',
  fields: [
    defineField({
      name: 'lineOne',
      title: 'Headline, first line',
      type: 'string',
      validation: (Rule) => Rule.required().max(24),
    }),
    defineField({
      name: 'lineTwo',
      title: 'Headline, second line',
      type: 'string',
      validation: (Rule) => Rule.required().max(24),
    }),
    defineField({
      name: 'subheadline',
      title: 'Text under the headline',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'availability',
      title: 'Availability sticker',
      description: 'For example "Booking projects from January 2027". Leave empty to hide it.',
      type: 'string',
    }),
  ],
  preview: { prepare: () => ({ title: 'Opening' }) },
})
