// Checks functions/_middleware.js (Accept: text/markdown negotiation, Docs #291).
// Run: node --test scripts/middleware.test.mjs
// The middleware is an ES module in a CommonJS package, so load it through a data URL.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const src = fs.readFileSync(new URL('../functions/_middleware.js', import.meta.url), 'utf8');
const { onRequest, wantsMarkdown, twinPath } = await import(`data:text/javascript,${encodeURIComponent(src)}`);

const assets = { '/docs.md': '# Docs', '/docs/API/Deliverable-API.md': '# Deliverable API', '/docs/Some%20Page.md': '# Encoded' };
const env = {
  ASSETS: {
    fetch: (url) =>
      Promise.resolve(
        assets[new URL(url).pathname]
          ? new Response(assets[new URL(url).pathname], { headers: { 'Content-Type': 'text/plain' } })
          : new Response('nf', { status: 404 }),
      ),
  },
};
const html = () => new Response('<h1>x</h1>', { headers: { 'Content-Type': 'text/html' } });
const run = (path, accept, method = 'GET') =>
  onRequest({
    request: new Request(`https://docs.turbodocx.com${path}`, { method, headers: accept ? { Accept: accept } : {} }),
    env,
    next: () => Promise.resolve(html()),
  });

test('wantsMarkdown respects q-values', () => {
  assert.equal(wantsMarkdown('text/markdown'), true);
  assert.equal(wantsMarkdown('text/markdown, text/html;q=0.9'), true);
  assert.equal(wantsMarkdown('text/html, text/markdown;q=0.5'), false);
  assert.equal(wantsMarkdown('text/markdown;q=0'), false);
  assert.equal(wantsMarkdown('text/html,application/xhtml+xml,*/*;q=0.8'), false);
  assert.equal(wantsMarkdown('text/markdown;q=0.5, */*'), false);
  assert.equal(wantsMarkdown('text/markdown, */*;q=0.1'), true);
});

test('twinPath maps doc routes to twins', () => {
  assert.equal(twinPath('/'), '/docs.md');
  assert.equal(twinPath('/docs'), '/docs.md');
  assert.equal(twinPath('/docs/'), '/docs.md');
  assert.equal(twinPath('/docs/API/Deliverable-API/'), '/docs/API/Deliverable-API.md');
});

test('markdown request gets the twin with Vary and discovery links', async () => {
  const res = await run('/docs/API/Deliverable-API', 'text/markdown');
  assert.equal(res.headers.get('Content-Type'), 'text/markdown; charset=utf-8');
  assert.match(res.headers.get('Vary'), /Accept/);
  assert.match(res.headers.get('Link'), /rel="api-catalog"/);
  assert.equal(await res.text(), '# Deliverable API');
});

test('hub, root, percent-encoded paths and HEAD', async () => {
  const [hub, root, encoded, head] = await Promise.all([
    run('/docs', 'text/markdown'),
    run('/', 'text/markdown'),
    run('/docs/Some%20Page', 'text/markdown'),
    run('/docs', 'text/markdown', 'HEAD'),
  ]);
  assert.equal(await hub.text(), '# Docs');
  assert.equal(await root.text(), '# Docs');
  assert.equal(await encoded.text(), '# Encoded');
  assert.equal(head.headers.get('Content-Type'), 'text/markdown; charset=utf-8');
});

test('browsers and pages without a twin get HTML with Vary', async () => {
  const responses = await Promise.all([run('/docs', 'text/html'), run('/docs/old-redirected-page', 'text/markdown')]);
  for (const res of responses) {
    assert.equal(res.headers.get('Content-Type'), 'text/html');
    assert.match(res.headers.get('Vary'), /Accept/);
  }
});

test('asset paths pass straight through', async () => {
  const res = await run('/img/logo.svg', 'text/markdown');
  assert.equal(res.headers.get('Vary'), null);
});
