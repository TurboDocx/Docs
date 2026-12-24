import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import ogImages from '../og-images.js';
import sidebars from '../sidebars.js';

const { ogImage } = ogImages;
const files = (dir) =>
  fs.readdirSync(dir, { recursive: true }).map((f) => f.split(path.sep).join('/'));

test('every doc in a section folder has a share image', () => {
  const docs = files('docs').filter((f) => /\/[^_/][^/]*\.mdx?$/.test(f));
  assert.ok(docs.length > 100);
  assert.deepEqual(docs.filter((docPath) => !ogImage({ docPath })), []);
});

test('MCP guides use the AI agents image, other integrations do not', () => {
  assert.equal(ogImage({ docPath: 'Integrations/Claude-MCP.md' }), '/img/og/ai-agents.png');
  assert.equal(ogImage({ docPath: 'Integrations/Zoom.md' }), '/img/og/integrations.png');
  assert.equal(ogImage({ docPath: 'Dashboard.md' }), undefined);
});

test('every generated index sets a share image, partials get none', () => {
  const links = [];
  const walk = (node) => {
    if (node?.link?.type === 'generated-index') links.push(node.link);
    if (node && typeof node === 'object') Object.values(node).forEach(walk);
  };
  walk(sidebars);
  walk(JSON.parse(fs.readFileSync('docs/TurboSign/embedded-signing/build/_category_.json', 'utf8')));
  assert.ok(links.length > 10);
  for (const link of links) assert.ok(link.image && fs.existsSync(`static${link.image}`), link.slug);
  assert.equal(ogImage({ docPath: 'TurboSign/embedded-signing/build/_setup-and-verify.mdx' }), undefined);
});

test('every share image exists and is a 1200x630 PNG', () => {
  const used = new Set(files('docs').map((docPath) => ogImage({ docPath })).filter(Boolean));
  for (const file of ['/img/turbodocx-og.png', ...used]) {
    const png = fs.readFileSync(`static${file}`);
    assert.equal(png.toString('latin1', 1, 4), 'PNG', file);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], file);
  }
});
