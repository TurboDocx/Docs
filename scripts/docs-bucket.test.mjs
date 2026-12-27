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
    '/docs/TurboSign/Webhooks#webhook-events': 'API & SDK basics',
    '/docs/API/webhook-events': 'API & SDK basics',
    '/docs/TurboSign/Conditional-Fields#step-4-send': 'TurboSign',
    '/docs/TurboSign/API-Conditional-Fields#how-it-works': 'TurboSign API & SDK',
    '/docs/TurboQuote/API-Prepared-By': 'TurboQuote API & SDK',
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
    return !DEV_BUCKETS.includes(bucket) && bucket !== 'Integrations' && samples?.length > 2;
  });
  assert.deepEqual(misplaced, [], 'add a rule for these pages in src/utils/docsBucket.mjs');
});

test('links to code sections that moved to their own page still land, next to a link to it', () => {
  const moved = {
    'TurboSign/Conditional-Fields': ['API-Conditional-Fields', ['how-it-works', 'the-metadata-contract', 'worked-example-a-checkbox-reveals-a-text-field', 'worked-example-a-checkbox-unlocks-a-locked-field', 'reveal-a-field-when-a-box-is-cleared', 'validation-and-fail-open-behavior', 'tips', 'how-the-app-maps-to-the-api']],
    'TurboSign/PDF-Signature-Templates': ['API-PDF-Signature-Templates', ['use-it-from-code']],
    'TurboQuote/Prepared-By-and-Sender-Identity': ['API-Prepared-By', ['reading-the-resolved-identity-in-code']],
  };
  for (const [page, [to, ids]] of Object.entries(moved)) {
    const text = readFileSync(`docs/${page}.md`, 'utf8');
    assert.ok(text.includes(`(./${to}.md)`), `${page} links ${to}`);
    for (const id of ids) assert.ok(text.includes(`id="${id}"`) || text.includes(`{#${id}}`), `${page}#${id}`);
  }
});
