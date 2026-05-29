import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'speakingTest',
  title: 'Speaking Test',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'part1Questions',
      title: 'Part 1 Questions',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'part2CueCard',
      title: 'Part 2 Cue Card',
      type: 'text',
    }),
    defineField({
      name: 'part3Questions',
      title: 'Part 3 Questions',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty Level',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'beginner' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Advanced', value: 'advanced' },
        ],
      },
    }),
  ],
})
