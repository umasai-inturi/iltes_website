import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Gieconnect Content')
    .items([
      S.documentTypeListItem('course').title('Courses'),
      S.documentTypeListItem('module').title('Modules'),
      S.documentTypeListItem('lesson').title('Lessons'),
      S.divider(),
      S.documentTypeListItem('speakingTest').title('Speaking Tests'),
      S.documentTypeListItem('listeningTest').title('Listening Tests'),
      S.documentTypeListItem('readingPassage').title('Reading Passages'),
      S.documentTypeListItem('writingTask').title('Writing Tasks'),
      S.documentTypeListItem('mockExam').title('Mock Exams'),
      S.divider(),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('language').title('Languages'),
      S.documentTypeListItem('book').title('Books'),
      S.divider(),
      S.documentTypeListItem('pricingPlan').title('Pricing Plans'),
      S.documentTypeListItem('testimonial').title('Testimonials'),
    ])
