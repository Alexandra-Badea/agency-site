import { defineField, defineType } from 'sanity'

// Still called "service" so the documents keep their type; in the studio and on the site they're prices
export default defineType({
  name: 'service',
  title: 'Price',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'What it is', description: 'For example "Posters"', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'from', title: 'From', description: 'The starting price, for example "£600"', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'description', title: 'One or two sentences', type: 'text', rows: 2, validation: (Rule) => Rule.required() }),
    defineField({
      name: 'order',
      title: 'Order on the page',
      type: 'number',
      validation: (Rule) => Rule.required().integer().min(1),
    }),
  ],
  orderings: [{ title: 'Order on the page', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'from' } },
})
