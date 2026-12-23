// Checks static/webmcp.js (WebMCP tools for isitagentready.com's webMcp check).
// Run: node --test scripts/webmcp.test.mjs
// The file is a browser ES module in a CommonJS package, so load it through a data URL.
// Importing it registers nothing here (Node has no WebMCP); each test calls registerTools
// with fake browser globals.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const src = fs.readFileSync(new URL('../static/webmcp.js', import.meta.url), 'utf8');
const { registerTools, twinPath } = await import(`data:text/javascript,${encodeURIComponent(src)}`);
const ORIGIN = 'https://docs.turbodocx.com';

const fakeResponse = (body, { status = 200, type = 'text/markdown; charset=utf-8' } = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  headers: { get: (h) => (h.toLowerCase() === 'content-type' ? type : null) },
  text: async () => body,
});

const host = (api, registrar) => ({
  window: api === 'toolManager' ? { toolManager: registrar } : {},
  document: api === 'document' ? { modelContext: registrar } : {},
  navigator: api === 'navigator' ? { modelContext: registrar } : {},
});

// Registers the tools on a fake browser; returns { registered, calls }.
function load({ api = 'toolManager', respond = () => fakeResponse('# Page') } = {}) {
  const registered = new Map();
  const calls = [];
  const registrar = {
    registerTool: async (tool) => {
      registered.set(tool.name, tool);
    },
  };
  const fetch = async (url, init) => {
    calls.push({ url, init });
    return respond(url);
  };
  registerTools({ ...host(api, registrar), location: { origin: ORIGIN }, fetch });
  return { registered, calls };
}

const run = (tools, name, input) => tools.get(name).execute(input, { signal: new AbortController().signal });

test('no-op without WebMCP', () => {
  const { registered } = load({ api: 'none' });
  assert.equal(registered.size, 0);
});

test('spec shape on window.toolManager', () => {
  const { registered } = load();
  assert.deepEqual([...registered.keys()], ['search_site', 'get_page_markdown', 'list_pages']);
  for (const t of registered.values()) {
    assert.match(t.name, /^[\w.-]{1,128}$/);
    assert.equal(typeof t.execute, 'function');
    const nlp = t.naturalLanguageProperties;
    assert.ok(nlp.description.length > 0);
    assert.equal(nlp.inputSchema.type, 'object');
    assert.equal(nlp.outputSchema.type, 'object');
    assert.equal(nlp.annotations.readOnlyHint, true);
    assert.equal(t.description, undefined);
  }
});

test('flat shape on document.modelContext and navigator.modelContext', () => {
  for (const api of ['document', 'navigator']) {
    const { registered } = load({ api });
    assert.equal(registered.size, 3, api);
    const t = registered.get('search_site');
    assert.equal(typeof t.execute, 'function');
    assert.equal(typeof t.description, 'string');
    assert.equal(t.inputSchema.type, 'object');
    assert.equal(t.outputSchema.type, 'object');
    assert.equal(t.annotations.readOnlyHint, true);
    assert.equal(t.naturalLanguageProperties, undefined);
  }
});

// Refuses search_site asynchronously and get_page_markdown synchronously.
const refusing = (names) => ({
  registerTool: (tool) => {
    names.push(tool.name);
    const refusals = {
      search_site: async () => {
        throw new Error('dup');
      },
      get_page_markdown: () => {
        throw new Error('sync');
      },
    };
    return (refusals[tool.name] ?? (async () => undefined))();
  },
});

test('one rejected or throwing registration does not stop the others', () => {
  const names = [];
  const fetch = () => assert.fail('no fetch at registration');
  const browser = host('toolManager', refusing(names));
  assert.equal(registerTools({ ...browser, location: { origin: ORIGIN }, fetch }), 3);
  assert.deepEqual(names, ['search_site', 'get_page_markdown', 'list_pages']);
});

test('search_site encodes, collapses and caps the query', async () => {
  const { registered, calls } = load();
  const out = await run(registered, 'search_site', { query: `  e-sign   & pricing?#x  ${'a'.repeat(500)}` });
  assert.equal(out.markdown, '# Page');
  const url = new URL(calls[0].url);
  assert.equal(url.origin, ORIGIN);
  assert.equal(url.pathname, '/.well-known/search');
  const q = url.searchParams.get('q');
  assert.ok(q.startsWith('e-sign & pricing?#x a'));
  assert.equal(q.length, 200);
  assert.equal(calls[0].init.credentials, 'omit');
  assert.ok(calls[0].init.signal);
});

test('search_site rejects empty or non-string queries without fetching', async () => {
  const { registered, calls } = load();
  const outs = await Promise.all(['', '   ', 42, null, undefined].map((query) => run(registered, 'search_site', { query })));
  outs.push(await run(registered, 'search_site', undefined));
  assert.ok(outs.every((o) => o.error === 'invalid_query'));
  assert.equal(calls.length, 0);
});

test('twinPath maps site paths to twins', () => {
  assert.equal(twinPath('/'), '/docs.md');
  assert.equal(twinPath('/pricing'), '/pricing.md');
  assert.equal(twinPath('/pricing/'), '/pricing.md');
  assert.equal(twinPath('/pricing.md'), '/pricing.md');
  assert.equal(twinPath('/products/turbosign?ref=x#top'), '/products/turbosign.md');
  assert.equal(twinPath('/index.md'), '/index.md');
});

test('get_page_markdown fetches the twin, including absolute same-site URLs', async () => {
  const { registered, calls } = load();
  const out = await run(registered, 'get_page_markdown', { path: `${ORIGIN}/pricing.md` });
  assert.equal(out.url, `${ORIGIN}/pricing.md`);
  assert.equal(calls[0].url, `${ORIGIN}/pricing.md`);
});

test('get_page_markdown rejects unsafe paths without fetching', async () => {
  const bad = [
    '',
    'pricing',
    '//evil.com/x.md',
    '/../x',
    '/a/../b',
    '/%2e%2e/x',
    '/a%2fb',
    String.raw`/a\b`,
    'https://evil.com/x',
    '/x:y',
    '/user@evil.com',
    '/a b',
    '/a\nb',
    '/logo.png',
    '/data.json',
    `/${'a'.repeat(200)}`,
    42,
    null,
    undefined,
    {},
    'https://docs.turbodocx.com.evil.com/x',
  ];
  const { registered, calls } = load();
  const outs = await Promise.all(bad.map((path) => run(registered, 'get_page_markdown', { path })));
  for (const [i, o] of outs.entries()) {
    assert.deepEqual(o, { error: 'invalid_path' }, JSON.stringify(bad[i]));
  }
  assert.equal(calls.length, 0);
});

test('non-markdown or failed responses become error codes', async () => {
  const html = load({ respond: () => fakeResponse('<html>', { type: 'text/html' }) });
  assert.deepEqual(await run(html.registered, 'get_page_markdown', { path: '/nope' }), { error: 'not_markdown' });
  const missing = load({ respond: () => fakeResponse('nf', { status: 404, type: 'text/html' }) });
  assert.deepEqual(await run(missing.registered, 'get_page_markdown', { path: '/nope' }), { error: 'not_found' });
  const offline = load({
    respond: () => {
      throw new Error('offline');
    },
  });
  assert.deepEqual(await run(offline.registered, 'search_site', { query: 'x y' }), { error: 'network_error' });
});

test('markdown is capped at 100k characters', async () => {
  const { registered } = load({ respond: () => fakeResponse('x'.repeat(150_000)) });
  const out = await run(registered, 'get_page_markdown', { path: '/' });
  assert.equal(out.markdown.length, 100_000);
  assert.equal(out.truncated, true);
});

test('list_pages reads /llms.txt', async () => {
  const { registered, calls } = load({ respond: () => fakeResponse('# TurboDocx', { type: 'text/plain; charset=utf-8' }) });
  const out = await run(registered, 'list_pages', {});
  assert.equal(calls[0].url, `${ORIGIN}/llms.txt`);
  assert.equal(out.markdown, '# TurboDocx');
});

test('every fetch stays same-origin', async () => {
  const { registered, calls } = load();
  await Promise.all([
    run(registered, 'search_site', { query: 'https://evil.com' }),
    run(registered, 'get_page_markdown', { path: '/integrations/salesforce' }),
    run(registered, 'list_pages', {}),
  ]);
  assert.equal(calls.length, 3);
  assert.ok(calls.every((c) => new URL(c.url).origin === ORIGIN));
});

test('get_page_markdown schema accepts the absolute URLs search_site returns', () => {
  const { registered } = load();
  const { path } = registered.get('get_page_markdown').naturalLanguageProperties.inputSchema.properties;
  assert.equal(path.pattern, undefined);
  assert.ok(`${ORIGIN}/pricing.md`.length <= path.maxLength);
});
