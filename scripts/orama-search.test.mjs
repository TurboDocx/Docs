import test from 'node:test';
import assert from 'node:assert/strict';
import { create, insertMultiple, search } from '@orama/orama';
import { ranking, tuneSearch } from '../src/utils/oramaSearch.js';

const db = tuneSearch(create({ schema: { title: 'string', category: 'enum', version: 'enum' } }));
await insertMultiple(db, [
  { title: 'template options', category: 'API & SDK basics', version: 'current' },
  { title: 'template guide', category: 'Guides', version: 'current' },
  { title: 'template sdk', category: 'API & SDK basics', version: 'current' },
  { title: 'template sdk guide', category: 'Guides', version: 'current' },
  { title: 'turbosign', category: 'Integrations', version: 'current' },
  { title: 'send with turbosign from your own app and code', category: 'TurboSign', version: 'current' },
  { title: 'send with turbosign from your own code', category: 'TurboSign API & SDK', version: 'current' },
  { title: 'wrike', category: 'Integrations', version: 'current' },
]);
const run = (term, category) =>
  search(db, {
    term,
    facets: { category: {} },
    where: { version: { eq: 'current' }, ...(category && { category: { eq: category } }) },
  });

test('guides lead, except for developer queries', async () => {
  assert.equal((await run('template')).hits[0].document.category, 'Guides');
  assert.equal((await run('template SDK')).hits[0].document.category, 'API & SDK basics');
});

test('a selected tab filters hits but every tab keeps its count', async () => {
  const r = await run('template', 'API & SDK basics');
  assert.ok(r.hits.every((h) => h.document.category === 'API & SDK basics'));
  assert.equal(r.count, 2);
  assert.deepEqual({ ...r.facets.category.values }, { Guides: 2, 'API & SDK basics': 2 });
});

test('a selected tab with no hits shows all hits, not a dead end', async () => {
  const r = await run('wrike', 'API & SDK basics');
  assert.equal(r.count, 1);
  assert.equal(r.hits[0].document.category, 'Integrations');
  assert.equal((await run('zzz', 'API & SDK basics')).count, 0);
});

test('a product search leads with app pages, or developer pages when it says so', async () => {
  const first = async (term) => (await run(term)).hits[0].document.category;
  assert.equal(await first('TurboSign'), 'TurboSign');
  assert.equal(await first('turbosign api'), 'TurboSign API & SDK');
});

test('words app users also type do not favour developer pages', () => {
  const app = [1, 1, { category: 'Integrations' }];
  const dev = [2, 1, { category: 'API & SDK basics' }];
  for (const term of ['install salesforce', 'go to dashboard', 'SharePoint/OneDrive setup']) {
    assert.equal(ranking(term)(app, dev), 0, term);
  }
  for (const term of ['install python sdk', '/v1/documents', '@turbodocx/sdk', 'createSignature']) {
    assert.ok(ranking(term)(app, dev) > 0, term);
  }
});

test('chips keep one order, app chips first', async () => {
  const chips = async (term) => Object.keys((await run(term)).facets.category.values);
  assert.deepEqual(await chips('turbosign'), ['TurboSign', 'Integrations', 'TurboSign API & SDK']);
  assert.deepEqual(await chips('turbosign sdk'), ['Guides', 'TurboSign', 'Integrations', 'TurboSign API & SDK', 'API & SDK basics']);
});
