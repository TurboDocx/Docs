// The shared engine and the reader rules on top of it. Run: node --test scripts/search-core.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildSearchIndex } from './search-index.mjs';
import { namesFor } from './reader-index.mjs';
import { answerFor, rank } from '../src/search/core.mjs';
import { ANSWERS } from '../src/search/answers.mjs';
import { NAMES } from '../src/search/names.mjs';
import { readerSearch } from '../src/search/reader.mjs';

const page = (route, title, body, extra = {}) => ({ title, url: `https://x.test/docs/${route}.md`, description: '', body: `# ${title}\n\n${body}`, ...extra });
const pages = [
  page('TurboSign/Setting-up-TurboSign', 'How to Get a Document Signed', 'Open TurboSign and send for signature.', { names: ['turbosign', 'docusign', 'send for signature'] }),
  page('SDKs/turbosign', 'TurboSign SDK', 'Install the TurboSign SDK to send for signature.\n\n## TurboSign signature errors\n\nTurboSign.'),
  page('Integrations/Salesforce', 'Salesforce', 'Login to Salesforce. Send TurboSign documents.\n\n## Signature fields\n\nAdd one.'),
  page('Templates', 'Create a Template', 'Upload a template with an SDK or by hand.'),
];
const index = buildSearchIndex(pages);
const BUCKETS = ['TurboSign', 'TurboSign API & SDK', 'Integrations', 'Guides'];
const readerIndex = { ...index, docs: index.docs.map((d, i) => ({ ...d, u: new URL(d.u).pathname.replace('.md', ''), b: BUCKETS[i], h: i === 2 ? [['Signature fields', 'signature-fields', 'Add one.']] : [] })) };
const titles = (query, options) => rank({ index, query, ...options }).results.map((r) => r.page.t);

test('another name for a page finds it first', () => {
  assert.equal(titles('docusign')[0], 'How to Get a Document Signed');
  assert.equal(titles('turbosign')[0], 'How to Get a Document Signed');
  assert.equal(titles('turbosign sdk')[0], 'TurboSign SDK');
});

test('a half-typed last word is completed only when asked', () => {
  assert.equal(titles('salesf', { typing: true })[0], 'Salesforce');
  assert.deepEqual(titles('salesf'), []);
});

test('a fixed typo is reported, and can be turned off', () => {
  assert.equal(rank({ index, query: 'Tempalte upload' }).corrected, 'template upload');
  assert.equal(rank({ index, query: 'template' }).corrected, '');
  assert.equal(rank({ index, query: 'salesf', typing: true }).corrected, '');
  assert.deepEqual(rank({ index, query: 'tempalte', literal: true }).results, []);
});

test('readers get app pages first, developers get developer pages first', () => {
  const first = (query) => readerSearch({ index: readerIndex, query }).results[0].page.b;
  assert.equal(first('turbosign'), 'TurboSign');
  assert.equal(first('turbosign sdk'), 'TurboSign API & SDK');
  assert.equal(first('send for signature'), 'TurboSign');
});

test('a result lists the sections that match', () => {
  const { results } = readerSearch({ index: readerIndex, query: 'salesforce signature' });
  assert.deepEqual(results[0].sections.map(([, id]) => id), ['signature-fields']);
});

test('answers fire for their question and nothing else', () => {
  const answer = (query) => answerFor({ answers: ANSWERS, query })?.title;
  for (const q of ['password', 'forgot password', 'how do i reset my password']) assert.match(answer(q), /password/i, q);
  for (const q of ['api key', 'how do i get my api key', 'where is my organization id']) assert.match(answer(q), /API key/, q);
  for (const q of ['pricing', 'how much does turbodocx cost', 'turbosign pricing']) assert.match(answer(q), /prices/, q);
  for (const q of ['price book', 'product price', 'add a price to a quote', 'password protect a pdf', 'api', 'webhook api key header', 'zzqx', '']) assert.equal(answer(q), undefined, q);
});

test('every answer says what its page says', () => {
  for (const { page: route, anchor, quotes } of ANSWERS.filter((a) => a.page)) {
    const text = readFileSync(route === '/docs' ? 'docs/Welcome-to-TurboDocx.md' : `docs${route.slice(5)}/index.md`, 'utf8');
    assert.ok(text.toLowerCase().includes(anchor.replaceAll('-', ' ')), `${route} has a "${anchor}" heading`);
    for (const quote of quotes) assert.ok(text.includes(quote), `${route} says "${quote}"`);
  }
});

test('other names belong to real pages', () => {
  assert.ok(Object.keys(NAMES).every((route) => route.startsWith('/docs')));
});

test('a menu of links does not make a page about what it links to', () => {
  const hub = page('home', 'Home', '- [Order a pizza](/pizza)\n\n### [Order a pizza](/pizza) {#p}\n\nPick a [pizza guide](/pizza) to start.');
  const [doc] = buildSearchIndex([...pages, hub]).docs.slice(-1);
  assert.equal('order' in doc.k, false);
  assert.equal('pizza' in doc.k, true); // a link inside a sentence still counts
});

test('the menu label is another name for the page', () => {
  const html = '<nav class="theme-doc-breadcrumbs"><span class="breadcrumbs__link">Guides</span><span class="breadcrumbs__link">Send in bulk</span></nav>';
  assert.deepEqual(namesFor({ route: '/docs/x', html, title: 'Bulk Signature Sending' }), ['Send in bulk']);
  assert.equal(namesFor({ route: '/docs/x', html, title: 'Send in bulk' }), undefined);
  assert.equal(namesFor({ route: '/docs/x', html: html.replace('Send in bulk', 'Overview'), title: 'Embedded' }), undefined);
});
