import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
  name: 'about',
  title: 'Studio',
  type: 'document',
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'paragraphs',
      title: 'Paragraphs',
      type: 'array',
      of: [defineArrayMember({ type: 'text', rows: 4 })],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'team',
      title: 'Team',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'person',
          fields: [
            defineField({ name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'role', title: 'Role', type: 'string' }),
          ],
          preview: { select: { title: 'name', subtitle: 'role' } },
        }),
      ],
    }),
    defineField({
      name: 'facts',
      title: 'Facts',
      description: 'Short label and value pairs, for example "Based in" and "Berlin"',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'fact',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'value', title: 'Value', type: 'string', validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        }),
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'availabilityHeading',
      title: 'Availability card heading',
      description: 'For example "Open for 2027 projects"',
      type: 'string',
    }),
    defineField({ name: 'availabilitySubtext', title: 'Availability card text', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'Studio' }) },
})
