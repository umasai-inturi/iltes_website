import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'writingTask',
  title: 'Writing Task',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'taskType',
      title: 'Task Type',
      type: 'string',
      options: {
        list: [
          { title: 'Task 1 (Academic)', value: 'task1_academic' },
          { title: 'Task 1 (General)', value: 'task1_general' },
          { title: 'Task 2', value: 'task2' },
        ],
      },
    }),
    defineField({
      name: 'prompt',
      title: 'Prompt/Question',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image/Chart (For Task 1)',
      type: 'image',
    }),
  ],
})
