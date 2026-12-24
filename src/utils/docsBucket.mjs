// Search chips, in display order. Pages about using the app and pages for developers never share one.
export const APP_BUCKETS = ['Guides', 'TurboSign', 'TurboQuote', 'Integrations'];
export const DEV_BUCKETS = ['TurboSign API & SDK', 'TurboQuote API & SDK', 'Documents API & SDK', 'API & SDK basics'];

const [SIGN_DEV, QUOTE_DEV, DOCS_DEV, BASICS] = DEV_BUCKETS;
// First match wins, against the page URL without /docs/. scripts/docs-bucket.test.mjs fails when a page full of
// code lands in an app chip, so a new developer page in a product folder needs a rule here.
const RULES = [
  // Pages with app steps and code: only the code sections are for developers.
  [/^TurboSign\/Conditional-Fields#(with-the-api|how-it-works|the-metadata|worked-example|reveal-a-field|validation|how-the-app-maps)/, SIGN_DEV],
  [/^TurboSign\/PDF-Signature-Templates#use-it-from-code/, SIGN_DEV],
  [/^TurboQuote\/Prepared-By-and-Sender-Identity#(quotes-created|reading-the)/, QUOTE_DEV],
  [/^API\/turbodocx-api-documentation$/, BASICS],
  [/^API\/.*(sign|webhook|audit|document-(status|recipients)|-document$|prepare-document)/, SIGN_DEV],
  [/^API(\/|$)/, DOCS_DEV],
  [/^SDKs\/(turbosign|webhooks)$/, SIGN_DEV],
  [/^SDKs\/quote$/, QUOTE_DEV],
  [/^SDKs\/deliverable$/, DOCS_DEV],
  [/^SDKs(\/|$)/, BASICS],
  [/^TurboSign\/(API-|Webhooks$|embedded-signing(\/|$)|external-id|identity-verification\/sender-override$)/, SIGN_DEV],
  [/^TurboDocx-Templating\/(API-Templates|ai-variable-generation)$/, DOCS_DEV],
  [/^TurboSign(\/|$)/, 'TurboSign'],
  [/^TurboQuote(\/|$)/, 'TurboQuote'],
  [/^Integrations(\/|$)/, 'Integrations'],
];

// The chip a search for a product should lead with: its developer one when the search is a developer's.
export const PRODUCT_BUCKETS = [
  [/turbo\s?sign/i, 'TurboSign', SIGN_DEV],
  [/turbo\s?quote/i, 'TurboQuote', QUOTE_DEV],
];

// Runs at build time from patches/@orama+plugin-docusaurus-v3+*.patch.
export function docsBucket(path = '') {
  const url = path.replace(/^\/docs\/?/, '');
  const page = url.split('#')[0].replace(/\/$/, '');
  return RULES.find(([pattern]) => pattern.test(page) || pattern.test(url))?.[1] ?? 'Guides';
}
