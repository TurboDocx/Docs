// Guides: "## Step 1: Open TurboSign" sections become numbered steps on the page.
// Run: node --test scripts/step-sections.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import stepSections from '../src/rehype/step-sections.mjs';

const el = (tagName, text) => ({ type: 'element', tagName, properties: {}, children: [{ type: 'text', value: text }] });
const run = (...children) => {
  const tree = { type: 'root', children };
  stepSections()(tree);
  return tree.children;
};
const textOf = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(''));

test('each step holds its heading and everything up to the next heading of its level', () => {
  const out = run(el('p', 'intro'), el('h2', 'Step 1: Open it'), el('p', 'a'), el('p', 'b'), el('h2', 'Step 2: Send it'), el('p', 'c'), el('h2', 'Next'), el('p', 'd'));
  assert.deepEqual(out.map((n) => n.properties.className ?? n.tagName), ['p', ['dx-step'], ['dx-step'], 'h2', 'p']);
  assert.equal(out[1].properties['data-step'], '1');
  assert.equal(out[1].children.length, 3);
});

test('the heading keeps its full words for screen readers, links and search', () => {
  const [step] = run(el('h2', 'Step 1: Open it'), el('p', 'a'));
  assert.equal(textOf(step.children[0]), 'Step 1: Open it');
  assert.deepEqual(step.children[0].children[0].properties.className, ['dx-sr-only']);
});

test('a guide whose steps have their own sub-sections keeps plain headings', () => {
  const children = [el('h2', 'Step 1: Open it'), el('h3', 'On a phone'), el('h2', 'Step 2: Send it')];
  assert.deepEqual(run(...children), children);
});

test('pages without steps are left alone', () => {
  const children = [el('h2', 'Steps to success'), el('p', 'a')];
  assert.deepEqual(run(...children), children);
});
