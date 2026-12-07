// Run: node --test scripts/api-reference-links.test.mjs
// A guide that names an API endpoint links that endpoint's reference page (docs/API/<id>.api.mdx),
// so readers and crawlers reach the reference from the guide, not only from the sidebar.
import test from 'node:test';
import assert from 'node:assert/strict';
import { endpointKey, referencePages, guideFiles, endpointsNamedIn, missingReferenceLinks } from './api-reference-links.mjs';

test('endpointKey ignores host, parameter names and case', () => {
  assert.equal(
    endpointKey('GET', 'https://api.turbodocx.com/turbosign/documents/{documentId}/download'),
    endpointKey('get', '/turbosign/documents/:id/download'),
  );
  assert.notEqual(endpointKey('GET', '/v1/deliverable'), endpointKey('POST', '/v1/deliverable'));
});

test('reads method and path from every generated reference page', () => {
  const pages = referencePages();
  assert.equal(pages.get(endpointKey('GET', '/turbosign/documents/{documentId}/download'))?.id, 'download-signed-document');
  assert.equal(pages.get(endpointKey('POST', '/turbosign/documents/{documentId}/signing-url'))?.title, 'Create Embedded Signing URL');
});

test('finds endpoints on code lines and in inline code', () => {
  const md = [
    '```http',
    'POST https://api.turbodocx.com/turbosign/single/prepare-for-review',
    '```',
    'Call `GET /turbosign/embedded-signing-settings` first.',
  ].join('\n');
  assert.deepEqual(endpointsNamedIn(md), [
    endpointKey('POST', '/turbosign/single/prepare-for-review'),
    endpointKey('GET', '/turbosign/embedded-signing-settings'),
  ]);
});

test('every guide links the reference page of each endpoint it names', () => {
  const pages = referencePages();
  const missing = guideFiles().flatMap((file) => missingReferenceLinks(file, pages));
  assert.deepEqual(missing, []);
});
