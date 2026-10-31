import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'step',
  title: 'Process step',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', description: 'One or two words, for example "Listen"', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'duration', title: 'How long it takes', description: 'For example "2 weeks"', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: (Rule) => Rule.required() }),
    defineField({
      name: 'order',
      title: 'Step number',
      type: 'number',
      validation: (Rule) => Rule.required().integer().min(1),
    }),
  ],
  orderings: [{ title: 'Step number', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', order: 'order' }, prepare: ({ title, order }) => ({ title: `${order ?? '?'}. ${title ?? ''}` }) },
})
