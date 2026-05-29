import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'heroBanner',
  title: 'Hero Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'ctaText1',
      title: 'Call to Action 1 Text',
      type: 'string',
    }),
    defineField({
      name: 'ctaLink1',
      title: 'Call to Action 1 Link',
      type: 'string',
    }),
    defineField({
      name: 'ctaText2',
      title: 'Call to Action 2 Text',
      type: 'string',
    }),
    defineField({
      name: 'ctaLink2',
      title: 'Call to Action 2 Link',
      type: 'string',
    }),
    defineField({
      name: 'isActive',
      title: 'Is Active',
      type: 'boolean',
      description: 'Set to true to display this banner on the homepage',
      initialValue: true,
    }),
  ],
})
