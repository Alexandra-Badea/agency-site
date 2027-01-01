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
      of: [defineArrayMember({ type: 'text', rows: 3 })],
      validation: (Rule) => Rule.required().min(1).max(3),
    }),
    defineField({
      name: 'people',
      title: 'The two of you',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'person',
          fields: [
            defineField({ name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'role', title: 'What they do', description: 'For example "Posters, identities, type"', type: 'string' }),
            defineField({ name: 'line', title: 'One line about them', type: 'string', validation: (Rule) => Rule.max(90) }),
            defineField({
              name: 'photo',
              title: 'Photo',
              description: 'Hands at work, upright (4:5)',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Description for screen readers', type: 'string' })],
            }),
          ],
          preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
        }),
      ],
      validation: (Rule) => Rule.required().min(1).max(4),
    }),
    defineField({
      name: 'address',
      title: 'Address',
      description: 'One line each, for example "Unit 4, 11 Mallard Mews" and "London E8 2NQ"',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
    defineField({ name: 'hours', title: 'Hours', description: 'For example "Monday to Thursday, 10 to 6. Fridays we print."', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'Studio' }) },
})
