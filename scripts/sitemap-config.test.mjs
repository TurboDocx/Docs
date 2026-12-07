// Checks the sitemap options in docusaurus.config.js.
// Run: node --test scripts/sitemap-config.test.mjs
// Google and Bing ignore <changefreq> and <priority> but use <lastmod> when it matches the
// page's real last change, and scripts/indexnow.mjs needs lastmod to send only changed pages.
// lastmod: 'datetime' takes each page's last commit time (deploy.yml checks out full history).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const config = createRequire(import.meta.url)('../docusaurus.config.js');
const classic = config.presets.find((p) => Array.isArray(p) && p[0] === 'classic');
const { sitemap, docs } = classic[1];

test('every sitemap URL carries its real last-change date', () => {
  assert.equal(sitemap.lastmod, 'datetime');
  assert.equal(docs.showLastUpdateTime, true);
});

test('changefreq and priority are left out', () => {
  assert.equal(sitemap.changefreq, null);
  assert.equal(sitemap.priority, null);
});

test('the noindexed root redirect stays out of the sitemap', () => {
  assert.deepEqual(sitemap.ignorePatterns, ['/']);
});
