// Every state of the search window and the moves between them (src/search/state.mjs).
// Run: node --test scripts/search-state.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSearchIndex } from './search-index.mjs';
import { marks, reduce, START, viewOf } from '../src/search/state.mjs';

const pages = [
  ...['Send a document', 'Manage signatures', 'Send in bulk', 'Conditional fields'].map((title) => ({ title, b: 'TurboSign', body: 'With TurboSign you sign a document.' })),
  ...['TurboSign API', 'TurboSign SDK', 'Webhooks'].map((title) => ({ title, b: 'TurboSign API & SDK', body: 'Call TurboSign from code.' })),
  { title: 'Salesforce', b: 'Integrations', body: 'Send a TurboSign document from Salesforce.' },
  ...Array.from({ length: 14 }, (_, i) => ({ title: `Template ${i}`, b: 'Guides', body: 'A template.' })),
];
const agents = buildSearchIndex(pages.map((p) => ({ ...p, url: `https://x.test/docs/${encodeURIComponent(p.title)}.md`, description: '' })));
const index = { v: agents.v, docs: agents.docs.map((d, i) => ({ ...d, u: `/docs/${i}`, d: '', b: pages[i].b, c: [], h: i === 0 ? [['Place the signature', 'place-the-signature', 'Drag it.']] : [] })) };
const run = (...actions) => actions.reduce(reduce, START);
const ready = [{ type: 'open' }, { type: 'loaded', index }];
const type = (query) => ({ type: 'type', query });
const names = (view) => view.groups.map((g) => g.name);

test('opening shows suggestions at once, before the search data arrives', () => {
  const view = viewOf(run({ type: 'open' }));
  assert.equal(view.kind, 'suggest');
  assert.deepEqual(names(view), ['Suggested']);
  assert.equal(view.rows.length, 5);
  assert.equal(view.active, 0);
});

test('typing before the data arrives waits, then the search runs by itself', () => {
  const waiting = run({ type: 'open' }, type('webhooks'));
  assert.equal(viewOf(waiting).kind, 'loading');
  assert.equal(viewOf(reduce(waiting, { type: 'loaded', index })).rows[0].page.t, 'Webhooks');
});

test('failed data keeps the text and the suggestions, and trying again runs the search', () => {
  const failed = run({ type: 'open' }, type('webhooks'), { type: 'failed' });
  assert.equal(viewOf(failed).kind, 'failed');
  assert.equal(viewOf(failed).rows.length, 5);
  assert.equal(viewOf(reduce(failed, { type: 'retry' })).kind, 'loading');
  assert.equal(viewOf([{ type: 'retry' }, { type: 'loaded', index }].reduce(reduce, failed)).kind, 'results');
});

test('a product search leads with the app, one line leads to its developer pages, and the reverse', () => {
  const app = viewOf(run(...ready, type('turbosign')));
  assert.deepEqual(names(app), ['Using TurboDocx', 'For developers', 'More for using TurboDocx']);
  assert.equal(app.groups[0].rows.length, 3);
  assert.deepEqual(app.groups[1].rows.map((r) => [r.kind, r.chip, r.count]), [['cross', 'TurboSign API & SDK', 3]]);
  const dev = viewOf(run(...ready, type('turbosign api')));
  assert.equal(dev.groups[0].name, 'For developers');
  assert.equal(dev.groups[1].rows.at(-1).chip, 'TurboSign');
});

test('chips: counts, filter, toggle, reset on clear and on close', () => {
  const all = run(...ready, type('turbosign'));
  assert.deepEqual(viewOf(all).chips.app, [['TurboSign', 4], ['Integrations', 1]]);
  assert.deepEqual(viewOf(all).chips.dev, [['TurboSign API & SDK', 3]]);
  const dev = reduce(all, { type: 'chip', chip: 'TurboSign API & SDK' });
  assert.ok(viewOf(dev).groups[0].rows.every((r) => r.page.b === 'TurboSign API & SDK'));
  assert.equal(viewOf(dev).groups[1].rows[0].chip, 'TurboSign');
  assert.equal(reduce(dev, { type: 'chip', chip: 'TurboSign API & SDK' }).chip, 'All');
  assert.equal(reduce(dev, { type: 'clear' }).chip, 'All');
  assert.equal(reduce(dev, { type: 'close' }).chip, 'All');
});

test('a chip with nothing for the next search shows everything and says so', () => {
  const view = viewOf(run(...ready, type('turbosign'), { type: 'chip', chip: 'Integrations' }, type('template')));
  assert.equal(view.emptyChip, 'Integrations');
  assert.ok(view.rows.length > 5);
});

test('phone audience buttons filter by who the page is for', () => {
  const view = viewOf(run(...ready, type('turbosign'), { type: 'audience', audience: 'dev' }));
  assert.ok(view.rows.filter((r) => r.kind === 'page').every((r) => r.page.b === 'TurboSign API & SDK'));
  assert.deepEqual(view.audiences, { all: 8, app: 5, dev: 3 });
});

test('arrows wrap around and typing goes back to the first row', () => {
  const s = run(...ready, type('turbosign'));
  const n = viewOf(s).rows.length;
  assert.equal(viewOf(reduce(s, { type: 'move', by: -1 })).active, n - 1);
  assert.equal(viewOf([{ type: 'move', by: 1 }, type('turbosign s')].reduce(reduce, s)).active, 0);
});

test('a long list grows, and the first new row becomes active', () => {
  const s = run(...ready, type('template'));
  const before = viewOf(s);
  const more = before.rows.findIndex((r) => r.kind === 'more');
  assert.ok(more > 0);
  const after = viewOf(reduce(s, { type: 'more', active: more }));
  assert.equal(after.active, more);
  assert.equal(after.rows[more].kind, 'page');
  assert.equal(after.rows.filter((r) => r.kind === 'page').length, 14);
});

test('every "Show more pages" adds pages, also when both audiences match', () => {
  const both = Array.from({ length: 60 }, (_, i) => ({ title: `Zebra ${i}`, b: i % 4 === 0 ? 'Guides' : 'TurboSign API & SDK', body: 'A zebra.' })).concat(Array.from({ length: 60 }, (_, i) => ({ title: `Lion ${i}`, b: 'Guides', body: 'A lion.' })));
  const zebras = buildSearchIndex(both.map((p) => ({ ...p, url: `https://x.test/docs/${encodeURIComponent(p.title)}.md`, description: '' })));
  const docs = zebras.docs.map((d, i) => ({ ...d, u: `/docs/${i}`, d: '', b: both[i].b, c: [], h: [] }));
  let s = run({ type: 'open' }, { type: 'loaded', index: { v: zebras.v, docs } }, type('zebra'));
  const pagesIn = (state) => viewOf(state).rows.filter((r) => r.kind === 'page').length;
  let clicks = 0;
  while (viewOf(s).rows.some((r) => r.kind === 'more')) {
    const next = reduce(s, { type: 'more' });
    assert.ok(pagesIn(next) > pagesIn(s), `click ${clicks + 1} added nothing`);
    s = next;
    clicks += 1;
  }
  const lead = viewOf(s).rows[0].page.b;
  const shown = viewOf(s).rows.filter((r) => r.kind === 'page' && r.page.b === lead).length;
  assert.equal(shown, both.filter((p) => p.b === lead && p.title.startsWith('Zebra')).length);
});

test('typos: says what it searched, and can search the exact text', () => {
  const fixed = run(...ready, type('tempalte'));
  assert.equal(viewOf(fixed).corrected, 'template');
  assert.equal(viewOf(reduce(fixed, { type: 'literal' })).kind, 'none');
  assert.equal(reduce(reduce(fixed, { type: 'literal' }), type('tempalt')).literal, false);
});

test('nothing found: says so and still offers suggestions; an answer alone is not "nothing"', () => {
  const none = viewOf(run(...ready, type('zzqx')));
  assert.equal(none.kind, 'none');
  assert.equal(none.rows.length, 5);
  assert.equal(none.status, 'No results for "zzqx"');
  const price = viewOf(run(...ready, type('pricing')));
  assert.equal(price.kind, 'results');
  assert.match(price.answer.title, /prices/);
});

test('recent searches: last four, newest first, no repeats', () => {
  const s = ['a', 'b', 'c', 'd', 'b', 'e'].reduce((state, query) => reduce(state, { type: 'remember', query }), START);
  assert.deepEqual(s.recent, ['e', 'b', 'd', 'c']);
});

test('reopening brings back the last search', () => {
  const s = run(...ready, type('webhooks'), { type: 'close' }, { type: 'open' });
  assert.equal(s.query, 'webhooks');
  assert.equal(viewOf(s).kind, 'results');
});

test('marks the words that matched, whatever their ending', () => {
  assert.deepEqual(marks({ text: 'Manage your Signatures', terms: ['signature'] }), [['Manage your ', false], ['Signatures', true]]);
  assert.deepEqual(marks({ text: 'No match', terms: [] }), [['No match', false]]);
});

test('Enter opens nothing by surprise when there are no results or no data: Down picks a suggestion first', () => {
  const failed = [{ type: 'open' }, { type: 'type', query: 'x' }, { type: 'failed' }];
  assert.equal(viewOf(run(...failed)).active, -1);
  assert.equal(viewOf(run(...failed, { type: 'move', by: 1 })).active, 0);
  const last = viewOf(run(...failed, { type: 'move', by: -1 }));
  assert.equal(last.active, last.rows.length - 1);
  assert.equal(viewOf(run({ type: 'open' })).active, 0);
});

test('reopening after a failed download tries again', () => {
  assert.equal(run({ type: 'open' }, { type: 'failed' }, { type: 'close' }, { type: 'open' }).data, 'none');
});

test('a failed download is not kept, a good one is', async () => {
  const { loadIndex } = await import('../src/search/load.mjs');
  const { timeout } = AbortSignal;
  delete AbortSignal.timeout; // Safari 15 and iOS 15 do not have it
  await assert.rejects(loadIndex({ fetch: async () => new Response('', { status: 404 }) }), /404/);
  AbortSignal.timeout = timeout;
  await assert.rejects(loadIndex({ fetch: async () => new Response('', { status: 500 }) }), /500/);
  await assert.rejects(loadIndex({ limit: 5, fetch: (_, { signal }) => new Promise((_resolve, reject) => { const alive = setTimeout(() => {}, 1000); signal.addEventListener('abort', () => { clearTimeout(alive); reject(signal.reason); }); }) }), /timeout/i);
  let calls = 0;
  const fetch = async () => { calls += 1; return Response.json({ docs: [] }); };
  assert.deepEqual(await loadIndex({ fetch }), { docs: [] });
  await loadIndex({ fetch });
  assert.equal(calls, 1);
});
