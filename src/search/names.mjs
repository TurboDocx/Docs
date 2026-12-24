// What else people call a page: other products' names, everyday words, the question they type.
// What the menu calls it is added by the build (scripts/reader-index.mjs).
// The page is found first when a search is one of these. Keep each name short and specific.
export const NAMES = {
  '/docs/Advanced-Configuration/Single-Sign-On': ['okta', 'entra id', 'azure ad', 'saml', 'oidc'],
  '/docs': ['login', 'log in', 'sign in to turbodocx', 'sign up', 'forgot password', 'reset password', 'create an account'],
  '/docs/SDKs': ['api key', 'organization id', 'credentials'],
  '/docs/API/turbodocx-api-documentation': ['api', 'rest api', 'api reference'],
  '/docs/TurboSign/Conditional-Fields': ['hide a field', 'show a field'],
  '/docs/TurboSign/Setting-up-TurboSign': ['get a document signed', 'turbosign', 'docusign', 'adobe sign', 'send for signature', 'signature', 'signature field'],
  '/docs/TurboSign/Managing-Your-Signatures': ['who signed', 'remind signer', 'cancel document', 'download signed document'],
  '/docs/TurboSign/Email-Deliverability-and-DKIM-DMARC': ['email spam', 'email not received'],
  '/docs/SDKs/quote': ['turboquote api'],
  '/docs/SDKs/javascript': ['node', 'nodejs', 'typescript'],
  '/docs/TurboQuote/Creating-a-New-Quote': ['turboquote', 'cpq', 'proposal'],
  '/docs/TurboQuote/Adding-a-New-Product': ['price book', 'product catalog'],
  '/docs/TurboQuote/Bulk-Importing-from-a-Spreadsheet': ['import products', 'excel', 'csv'],
  '/docs/TurboDocx-Templating/How-to-Create-a-Knowledgebase-Entry': ['knowledge base'],
  '/docs/TurboDocx-Templating/How-to-Create-a-Presentation-Template': ['powerpoint template'],
  '/docs/TurboDocx-Templating/Brand-Identity': ['logo', 'brand colors'],
  '/docs/TurboDocx-Templating/Additional-Information': ['template variables', 'merge fields'],
  '/docs/TurboQuote/How-to-Configure-Quote-Numbering': ['quote number format'],
  '/docs/TurboSign/API-Bulk-Signatures': ['bulk send', 'send many documents at once'],
  '/docs/TurboSign/API-Signatures': ['turbosign api', 'esignature api'],
  '/docs/TurboSign/embedded-signing/own-iframe': ['embedded signing iframe'],
  '/docs/API/generate-deliverable': ['generate deliverable'],
};
