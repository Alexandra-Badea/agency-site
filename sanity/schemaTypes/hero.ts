import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Opening',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      description: 'For example "We build brands that move culture."',
      type: 'string',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'accentWord',
      title: 'Word printed in lime',
      description: 'One word from the headline, for example "brands". Leave empty for none.',
      type: 'string',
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
      title: 'Availability badge',
      description: 'The text on the turning badge, for example "Open for 2027 projects"',
      type: 'string',
    }),
  ],
  preview: { prepare: () => ({ title: 'Opening' }) },
})
