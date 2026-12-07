#!/usr/bin/env node
// Submit only the pages that changed in this deploy to IndexNow (Bing, Yandex, Seznam, Naver...).
//
//   node scripts/indexnow.mjs --live live-sitemap.xml --next build/sitemap.xml
//
// --live is the sitemap that was live before this deploy (a saved file, or a URL fetched before
// the deploy). A URL is submitted when it is new or its <lastmod> changed. lastmod is each page's
// last commit time (sitemap lastmod: 'datetime' in docusaurus.config.js), so unchanged pages are
// never re-sent. KEY must match the key file served at https://docs.turbodocx.com/<key>.txt
// (static/<key>.txt); IndexNow keys are public by design, the served file proves ownership.
// Same logic as www.turbodocx.com's scripts/indexnow.mjs; keep the two in step.
// Spec: https://www.indexnow.org/documentation  Tests: node --test scripts/indexnow.test.mjs
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const HOST = 'docs.turbodocx.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 10_000;
export const KEY = '83ba63194d6e4b31a960c844585c2a8b';

export function parseSitemap(xml) {
  const map = new Map();
  for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
    const loc = /<loc>\s*([^<\s]+)\s*<\/loc>/.exec(block)?.[1];
    if (loc) {
      map.set(loc, /<lastmod>\s*([^<\s]+)\s*<\/lastmod>/.exec(block)?.[1] ?? '');
    }
  }
  return map;
}

export function changedUrls(liveXml, nextXml) {
  const live = parseSitemap(liveXml);
  return [...parseSitemap(nextXml)].filter(([loc, lastmod]) => live.get(loc) !== lastmod).map(([loc]) => loc);
}

export function buildPayload(urls, key) {
  // IndexNow keys: 8 to 128 characters of a-z, A-Z, 0-9 and dashes.
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
    throw new Error('INDEXNOW_KEY must be 8-128 characters of letters, digits and dashes');
  }
  return { host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: urls.slice(0, MAX_URLS) };
}

// Never throws: a failed submit is reported, not fatal, because the site is already deployed.
export async function submitUrls({ urls, key, fetchImpl = fetch }) {
  try {
    const res = await fetchImpl(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(buildPayload(urls, key)),
    });
    // 200 OK and 202 Accepted (key still being verified) are both success.
    if (res.status === 200 || res.status === 202) {
      return { ok: true, status: res.status };
    }
    const body = await res.text();
    return { ok: false, status: res.status, error: body.slice(0, 300) };
  } catch (error) {
    return { ok: false, error: String(error?.message ?? error) };
  }
}

const arg = (name) => process.argv[process.argv.indexOf(name) + 1];

async function main() {
  const live = arg('--live');
  let liveXml = '';
  try {
    if (/^https?:/.test(live)) {
      const res = await fetch(live, { headers: { 'User-Agent': 'TurboDocx-deploy-indexnow' } });
      liveXml = res.ok ? await res.text() : '';
    } else {
      liveXml = fs.readFileSync(live, 'utf8');
    }
  } catch {
    liveXml = ''; // unreadable: every URL counts as new
  }
  const urls = changedUrls(liveXml, fs.readFileSync(arg('--next'), 'utf8'));
  if (urls.length === 0) {
    console.log('IndexNow: no changed URLs, nothing to submit');
    return;
  }
  const result = await submitUrls({ urls, key: KEY });
  const sent = Math.min(urls.length, MAX_URLS);
  if (result.ok) {
    console.log(`IndexNow: submitted ${sent} changed URL(s), HTTP ${result.status}`);
    for (const u of urls.slice(0, 50)) {
      console.log(`  ${u}`);
    }
  } else {
    console.warn(`::warning::IndexNow: ${sent} URL(s) not submitted (${result.status ? `HTTP ${result.status}` : 'no response'}): ${result.error}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
