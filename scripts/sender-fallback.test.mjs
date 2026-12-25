// The API never rejects a request for a missing sender: it falls back to a TurboDocx no-reply address.
// Several pages said it returned 400, while others said it did not. Keep them in agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const docs = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const read = (file) => readFileSync(path.join(docs, file), 'utf8');

const PAGES = [
  'SDKs/quote.md',
  'TurboQuote/How-to-Set-Your-Quote-Sender-Information.md',
  'TurboQuote/API-Prepared-By.md',
  'TurboQuote/Prepared-By-and-Sender-Identity.md',
  'TurboSign/API-Bulk-Signatures.md',
  'TurboSign/API-Signatures.md',
];

for (const page of PAGES) {
  test(`${page} does not say a missing sender is rejected`, () => {
    assert.doesNotMatch(read(page), /Sender(?:Email|Name)Required/);
  });
  test(`${page} does not mark senderEmail as required`, () => {
    assert.doesNotMatch(read(page), /senderEmail`? is required|\| senderEmail .*\*\*Yes\*\*/);
  });
  test(`${page} says what happens instead`, () => {
    assert.match(read(page), /no-reply@turbodocx\.com/);
  });
}
