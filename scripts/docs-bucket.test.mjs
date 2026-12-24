import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { DEV_BUCKETS, docsBucket } from '../src/utils/docsBucket.mjs';

test('app and developer pages of one product get different chips', () => {
  const expected = {
    '/docs': 'Guides',
    '/docs/TurboDocx-Templating/How-to-Create-a-Template': 'Guides',
    '/docs/TurboDocx-Templating/API-Templates#response-4': 'Documents API & SDK',
    '/docs/TurboSign/Setting-up-TurboSign#step-1-open-turbosign': 'TurboSign',
    '/docs/TurboSign/how-to-enable-embedded-signing': 'TurboSign',
    '/docs/TurboSign/embedded-signing': 'TurboSign API & SDK',
    '/docs/TurboSign/Webhooks#webhook-events': 'TurboSign API & SDK',
    '/docs/TurboSign/Conditional-Fields#step-4-send': 'TurboSign',
    '/docs/TurboSign/Conditional-Fields#with-the-api-and-sdks': 'TurboSign API & SDK',
    '/docs/API/void-document': 'TurboSign API & SDK',
    '/docs/API/generate-deliverable': 'Documents API & SDK',
    '/docs/API/Deliverable-API#download-source-document': 'Documents API & SDK',
    '/docs/API/turbodocx-api-documentation': 'API & SDK basics',
    '/docs/SDKs/quote#installation': 'TurboQuote API & SDK',
    '/docs/SDKs': 'API & SDK basics',
    '/docs/Integrations/Wrike': 'Integrations',
  };
  for (const [path, bucket] of Object.entries(expected)) assert.equal(docsBucket(path), bucket, path);
});

test('no page full of code sits in an app chip', () => {
  const files = globSync('docs/**/*.md').filter((file) => !/[\\/]_/.test(file));
  assert.ok(files.length > 90);
  const misplaced = files.filter((file) => {
    const text = readFileSync(file, 'utf8');
    if (/^(unlisted|draft): *true/m.test(text)) return false; // not in search
    const slug = text.match(/^slug: *["']?([^"'\n]+)/m)?.[1];
    const url = '/docs' + (slug ?? '/' + file.replaceAll('\\', '/').replace(/^docs\/|(\/index)?\.md$/g, ''));
    const samples = text.match(/^\s*```(bash|curl|js|javascript|jsx|tsx|ts|typescript|python|php|go|java|ruby|json|http)\b/gm);
    const bucket = docsBucket(url);
    // Integrations keeps its own command line and MCP setup pages.
    if (DEV_BUCKETS.includes(bucket) || bucket === 'Integrations' || !(samples?.length > 2)) return false;
    return docsBucket(url + '#with-the-api') === bucket; // a page split by section is fine
  });
  assert.deepEqual(misplaced, [], 'add a rule for these pages in src/utils/docsBucket.mjs');
});

test('section rules still match the headings they were written for', () => {
  const developerSections = (page) =>
    [...readFileSync(`docs/${page}.md`, 'utf8').matchAll(/^#{2,3} (.+)$/gm)]
      .map(([, heading]) => heading.match(/\{#(.+)\}/)?.[1] ?? heading.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s/g, '-'))
      .filter((slug) => DEV_BUCKETS.includes(docsBucket(`/docs/${page}#${slug}`))).length;
  assert.equal(developerSections('TurboSign/Conditional-Fields'), 8);
  assert.equal(developerSections('TurboSign/PDF-Signature-Templates'), 1);
  assert.equal(developerSections('TurboQuote/Prepared-By-and-Sender-Identity'), 2);
});
