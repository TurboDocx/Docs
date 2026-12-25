// What search offers before anything is typed, and when it finds nothing or cannot load. Written here
// so it never waits for the search data (search-index.json). Same shape as that index's pages.
export const SUGGESTED = [
  { u: '/docs/TurboSign/Setting-up-TurboSign', t: 'How to Get a Document Signed with TurboSign', d: 'Prepare a document, add the people who sign, and send it.', b: 'TurboSign', c: ['Guides', 'TurboSign'], h: [] },
  { u: '/docs/TurboDocx-Templating/How-to-Create-a-Template', t: 'How to Create a Template', d: 'Turn an existing document into a reusable template.', b: 'Guides', c: ['Guides', 'Documents and templates'], h: [] },
  { u: '/docs/TurboDocx-Templating/How-to-Create-a-Deliverable', t: 'How to Create a Deliverable', d: 'Generate a finished document from a template.', b: 'Guides', c: ['Guides', 'Documents and templates'], h: [] },
  { u: '/docs/TurboQuote/Creating-a-New-Quote', t: 'Creating a New Quote', d: 'Build your first quote from products, price books and line items.', b: 'TurboQuote', c: ['Guides', 'TurboQuote'], h: [] },
  { u: '/docs/SDKs', t: 'SDKs Overview', d: 'Pick your language, install the client library, and find your API key.', b: 'API & SDK basics', c: ['Developers', 'API & SDK basics'], h: [] },
];

export const BROWSE = [
  ['Documents and templates', '/docs/TurboDocx-Templating/How-to-Create-a-Template'],
  ['TurboSign', '/docs/TurboSign/Setting-up-TurboSign'],
  ['TurboQuote', '/docs/TurboQuote/Creating-a-New-Quote'],
  ['Integrations', '/docs/Integrations/SalesForce'],
  ['For developers', '/docs/SDKs'],
];
