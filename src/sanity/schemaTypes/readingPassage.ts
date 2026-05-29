import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'readingPassage',
  title: 'Reading Passage',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Passage Text',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'questions',
      title: 'Questions JSON or Text',
      type: 'text',
    }),
  ],
})
