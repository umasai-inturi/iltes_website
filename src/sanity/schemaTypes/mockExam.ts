import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'mockExam',
  title: 'Mock Exam',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'speakingTest',
      title: 'Speaking Test',
      type: 'reference',
      to: [{ type: 'speakingTest' }],
    }),
    defineField({
      name: 'listeningTest',
      title: 'Listening Test',
      type: 'reference',
      to: [{ type: 'listeningTest' }],
    }),
    defineField({
      name: 'readingPassage1',
      title: 'Reading Passage 1',
      type: 'reference',
      to: [{ type: 'readingPassage' }],
    }),
    defineField({
      name: 'readingPassage2',
      title: 'Reading Passage 2',
      type: 'reference',
      to: [{ type: 'readingPassage' }],
    }),
    defineField({
      name: 'readingPassage3',
      title: 'Reading Passage 3',
      type: 'reference',
      to: [{ type: 'readingPassage' }],
    }),
    defineField({
      name: 'writingTask1',
      title: 'Writing Task 1',
      type: 'reference',
      to: [{ type: 'writingTask' }],
    }),
    defineField({
      name: 'writingTask2',
      title: 'Writing Task 2',
      type: 'reference',
      to: [{ type: 'writingTask' }],
    }),
  ],
})
