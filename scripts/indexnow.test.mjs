// Checks scripts/indexnow.mjs: only pages that are new or whose <lastmod> changed are sent.
// Run: node --test scripts/indexnow.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseSitemap, changedUrls, buildPayload, submitUrls, KEY } from './indexnow.mjs';

const sitemap = (entries) =>
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries
    .map(([loc, lastmod]) => `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    .join('')}</urlset>`;

const A = 'https://docs.turbodocx.com/docs/A';
const B = 'https://docs.turbodocx.com/docs/B';
const C = 'https://docs.turbodocx.com/docs/C';

test('parseSitemap reads every loc with its lastmod', () => {
  assert.deepEqual([...parseSitemap(sitemap([[A, '2026-12-01'], [B]]))], [[A, '2026-12-01'], [B, '']]);
});

test('only new pages and pages whose lastmod changed are sent', () => {
  const live = sitemap([[A, '2026-11-01'], [B, '2026-11-01']]);
  const next = sitemap([[A, '2026-11-01'], [B, '2026-12-03'], [C, '2026-12-03']]);
  assert.deepEqual(changedUrls(live, next), [B, C]);
});

test('an unchanged sitemap sends nothing', () => {
  const xml = sitemap([[A, '2026-11-01'], [B, '2026-11-01']]);
  assert.deepEqual(changedUrls(xml, xml), []);
});

test('an unreadable live sitemap counts every page as new', () => {
  assert.deepEqual(changedUrls('', sitemap([[A, '2026-11-01']])), [A]);
});

test('the payload names the docs host and the key file served from static/', () => {
  const p = buildPayload([A], KEY);
  assert.equal(p.host, 'docs.turbodocx.com');
  assert.equal(p.keyLocation, `https://docs.turbodocx.com/${KEY}.txt`);
  assert.deepEqual(p.urlList, [A]);
  assert.equal(fs.readFileSync(new URL(`../static/${KEY}.txt`, import.meta.url), 'utf8').trim(), KEY);
});

test('a bad key is refused before anything is sent', () => {
  assert.throws(() => buildPayload([A], 'bad key!'), /INDEXNOW_KEY/);
});

test('a failed submit is reported, never thrown (the site is already deployed)', async () => {
  const fail = await submitUrls({ urls: [A], key: KEY, fetchImpl: async () => ({ status: 403, text: async () => 'UserForbiddedToAccessSite' }) });
  assert.deepEqual(fail, { ok: false, status: 403, error: 'UserForbiddedToAccessSite' });
  const down = await submitUrls({ urls: [A], key: KEY, fetchImpl: async () => { throw new Error('ECONNRESET'); } });
  assert.equal(down.ok, false);
  for (const status of [200, 202]) {
    assert.deepEqual(await submitUrls({ urls: [A], key: KEY, fetchImpl: async () => ({ status }) }), { ok: true, status });
  }
});

// Bing answers 403 UserForbiddedToAccessSite to IndexNow for a host that is not a verified site
// in Bing Webmaster Tools (8 Dec 2026: www, under the verified turbodocx.com property, got 200; docs got 403).
// docs.turbodocx.com is verified with Bing's file method: static/BingSiteAuth.xml, served at the root.
test('the Bing site verification file is served from static/', () => {
  const xml = fs.readFileSync(new URL('../static/BingSiteAuth.xml', import.meta.url), 'utf8');
  assert.match(xml, /^<\?xml version="1\.0"\?>\s*<users>\s*<user>[0-9A-F]{32}<\/user>\s*<\/users>\s*$/);
});
