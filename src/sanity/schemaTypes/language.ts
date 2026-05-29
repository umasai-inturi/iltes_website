import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'language',
  title: 'Language',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'code',
      title: 'Language Code',
      type: 'string',
      description: 'E.g., "en" for English, "hi" for Hindi',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Language Flag/Icon',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
  ],
})
