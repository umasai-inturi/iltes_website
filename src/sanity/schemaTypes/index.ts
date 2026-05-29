import { type SchemaTypeDefinition } from 'sanity'
import course from './course'
import moduleSchema from './module'
import lesson from './lesson'
import speakingTest from './speakingTest'
import listeningTest from './listeningTest'
import writingTask from './writingTask'
import readingPassage from './readingPassage'
import mockExam from './mockExam'
import testimonial from './testimonial'
import pricingPlan from './pricingPlan'
import book from './book'
import language from './language'
import category from './category'
import heroBanner from './heroBanner'
import workflowStep from './workflowStep'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    course,
    moduleSchema,
    lesson,
    speakingTest,
    listeningTest,
    writingTask,
    readingPassage,
    mockExam,
    testimonial,
    pricingPlan,
    book,
    language,
    category,
    heroBanner,
    workflowStep,
  ],
}
