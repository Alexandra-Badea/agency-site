import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Nova Studio')
    .items([
      S.listItem().title('Opening').id('hero').child(S.document().schemaType('hero').documentId('hero').title('Opening')),
      S.documentTypeListItem('caseStudy').title('Case studies'),
      S.documentTypeListItem('service').title('Services'),
      S.listItem().title('Studio').id('about').child(S.document().schemaType('about').documentId('about').title('Studio')),
      S.documentTypeListItem('step').title('Process'),
    ])
