import test from 'node:test';
import assert from 'node:assert/strict';
import { create, insertMultiple, search } from '@orama/orama';
import { tuneSearch } from '../src/utils/oramaSearch.js';

const db = tuneSearch(create({ schema: { title: 'string', category: 'enum', version: 'enum' } }));
await insertMultiple(db, [
  { title: 'template options', category: 'SDKs', version: 'current' },
  { title: 'template guide', category: 'Guides', version: 'current' },
  { title: 'template sdk', category: 'SDKs', version: 'current' },
  { title: 'template sdk guide', category: 'Guides', version: 'current' },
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
  assert.equal((await run('template SDK')).hits[0].document.category, 'SDKs');
});

test('a selected tab filters hits but every tab keeps its count', async () => {
  const r = await run('template', 'SDKs');
  assert.ok(r.hits.every((h) => h.document.category === 'SDKs'));
  assert.equal(r.count, 2);
  assert.deepEqual({ ...r.facets.category.values }, { SDKs: 2, Guides: 2 });
});

test('a selected tab with no hits shows all hits, not a dead end', async () => {
  const r = await run('wrike', 'SDKs');
  assert.equal(r.count, 1);
  assert.equal(r.hits[0].document.category, 'Integrations');
  assert.equal((await run('zzz', 'SDKs')).count, 0);
});
