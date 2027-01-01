import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Opening',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      description: 'The line over the bare wall, for example "We make posters, identities and websites for people with something to say."',
      type: 'string',
      validation: (Rule) => Rule.required().max(90),
    }),
    defineField({
      name: 'intro',
      title: 'Second line',
      description: 'Shown while the first poster goes up, for example "Two of us. No account managers."',
      type: 'string',
      validation: (Rule) => Rule.required().max(60),
    }),
  ],
  preview: { prepare: () => ({ title: 'Opening' }) },
})
