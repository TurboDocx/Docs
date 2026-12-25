// Checks static/_headers rules that matter for search engines.
// Run: node --test scripts/headers.test.mjs
// Resolves headers the way Cloudflare Pages does: every matching rule applies in file
// order, `! Name` detaches a header set by an earlier rule, and `:splat` is the text the
// `*` matched. https://developers.cloudflare.com/pages/configuration/headers/
// Same checks as www.turbodocx.com's scripts/headers.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const file = fs.readFileSync(new URL('../static/_headers', import.meta.url), 'utf8');

function parseHeaders(text) {
  const rules = [];
  const lines = text.split('\n').filter((line) => line.trim() && !line.trim().startsWith('#'));
  for (const line of lines) {
    if (!/^\s/.test(line)) {
      rules.push({ pattern: line.trim(), ops: [] });
    } else if (line.trim().startsWith('!')) {
      rules.at(-1).ops.push({ detach: line.trim().slice(1).trim().toLowerCase() });
    } else {
      const i = line.indexOf(':');
      rules.at(-1).ops.push({ name: line.slice(0, i).trim().toLowerCase(), value: line.slice(i + 1).trim() });
    }
  }
  return rules;
}

function headersFor(path, rules) {
  const out = new Map();
  const escape = (s) => s.replaceAll(/[.+?^${}()|[\]\\]/g, String.raw`\$&`);
  for (const { pattern, ops } of rules) {
    const m = new RegExp(`^${pattern.split('*').map((s) => escape(s)).join('(.*)')}$`).exec(path);
    for (const op of m ? ops : []) {
      if (op.detach) {
        out.delete(op.detach);
      } else {
        const value = op.value.replace(':splat', m[1] ?? '');
        out.set(op.name, out.has(op.name) ? `${out.get(op.name)}, ${value}` : value);
      }
    }
  }
  return out;
}

const rules = parseHeaders(file);
const canonicals = (link = '') => [...link.matchAll(/<([^>]+)>;\s*rel="canonical"/g)].map((m) => m[1]);

test('a markdown twin points search engines at its HTML page', () => {
  assert.deepEqual(canonicals(headersFor('/docs/SDKs/agent-skills.md', rules).get('link')), ['https://docs.turbodocx.com/docs/SDKs/agent-skills']);
  assert.deepEqual(canonicals(headersFor('/docs/API/Deliverable-API.md', rules).get('link')), ['https://docs.turbodocx.com/docs/API/Deliverable-API']);
});

test('the hub twin points at the hub, once', () => {
  assert.deepEqual(canonicals(headersFor('/docs.md', rules).get('link')), ['https://docs.turbodocx.com/docs']);
});

test('twins keep the agent discovery links', () => {
  for (const path of ['/docs/SDKs/agent-skills.md', '/docs.md']) {
    const link = headersFor(path, rules).get('link') ?? '';
    assert.match(link, /<\/llms\.txt>; rel="describedby"/);
    assert.match(link, /rel="api-catalog"/);
    assert.match(link, /rel="service-desc"/);
  }
});

test('HTML pages get no canonical header (their <link rel=canonical> tag owns that)', () => {
  for (const path of ['/docs', '/docs/SDKs/agent-skills', '/']) {
    assert.deepEqual(canonicals(headersFor(path, rules).get('link')), []);
  }
});

test('only files with a content hash in their name are cached for good', () => {
  const cached = file.split(/\n(?=\/)/).filter((rule) => rule.includes('immutable')).map((rule) => rule.split('\n')[0]);
  assert.deepEqual(cached, ['/assets/*']);
});
