// Search chips, in display order. Pages about using the app and pages for developers never share one.
export const APP_BUCKETS = ['Guides', 'TurboSign', 'TurboQuote', 'Integrations'];
export const DEV_BUCKETS = ['TurboSign API & SDK', 'TurboQuote API & SDK', 'Documents API & SDK', 'API & SDK basics'];

const [SIGN_DEV, QUOTE_DEV, DOCS_DEV, BASICS] = DEV_BUCKETS;
// First match wins, against the page URL without /docs/. scripts/docs-bucket.test.mjs fails when a page full of
// code lands in an app chip, so a new developer page in a product folder needs a rule here.
const RULES = [
  [/^(API\/(turbodocx-api-documentation|webhook-events)|TurboSign\/Webhooks)$/, BASICS],
  [/^API\/.*(sign|webhook|audit|document-(status|recipients)|-document$|prepare-document)/, SIGN_DEV],
  [/^API(\/|$)/, DOCS_DEV],
  [/^SDKs\/(turbosign|webhooks)$/, SIGN_DEV],
  [/^(SDKs\/quote|TurboQuote\/API-Prepared-By)$/, QUOTE_DEV],
  [/^SDKs\/deliverable$/, DOCS_DEV],
  [/^SDKs(\/|$)/, BASICS],
  [/^TurboSign\/(API-|embedded-signing(\/|$)|external-id|identity-verification\/sender-override$)/, SIGN_DEV],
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

// The search chip of a page, from its address. Used by the index build and the search window.
export function docsBucket(path = '') {
  const page = path.replace(/^\/docs\/?/, '').split('#')[0].replace(/\/$/, '');
  return RULES.find(([pattern]) => pattern.test(page))?.[1] ?? 'Guides';
}
