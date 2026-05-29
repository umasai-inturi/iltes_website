import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'listeningTest',
  title: 'Listening Test',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'audioFile',
      title: 'Audio File URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'questions',
      title: 'Questions JSON or Text',
      type: 'text',
      description: 'You can store JSON structure here for the questions',
    }),
  ],
})
