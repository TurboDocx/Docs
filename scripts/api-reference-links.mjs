// Maps the endpoints a guide names to the generated API reference pages (docs/API/*.api.mdx),
// so a test can require each guide to link the reference page of every endpoint it names.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs');
const API_DIR = path.join(DOCS, 'API');
const METHODS = 'GET|POST|PUT|PATCH|DELETE';

/** One key per endpoint: method + path, without host, parameter names or case. */
export function endpointKey(method, url) {
  const route = url
    .replace(/^https?:\/\/[^/]+/, '')
    .replace(/[?#].*$/, '')
    .replace(/\{[^}]+\}|:[A-Za-z_]+/g, '{}')
    .replace(/\/$/, '')
    .toLowerCase();
  return `${method.toUpperCase()} ${route}`;
}

/** Map of endpointKey to { id, title } for every generated reference page. */
export function referencePages() {
  const pages = new Map();
  for (const name of readdirSync(API_DIR).filter((n) => n.endsWith('.api.mdx'))) {
    const text = readFileSync(path.join(API_DIR, name), 'utf8');
    const method = text.match(/method=\{?"([a-z]+)"/)?.[1];
    const route = text.match(/path=\{?"([^"]+)"/)?.[1];
    if (method && route) {
      const title = text.match(/^title:\s*"?(.*?)"?\s*$/m)?.[1] ?? name;
      pages.set(endpointKey(method, route), { id: name.replace(/\.api\.mdx$/, ''), title });
    }
  }
  return pages;
}

/** Every hand-written doc (generated reference pages excluded). */
export function guideFiles(dir = DOCS) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return guideFiles(full);
    return /\.mdx?$/.test(entry.name) && !entry.name.endsWith('.api.mdx') ? [full] : [];
  });
}

/** Endpoint keys a page names, in order of first mention: code lines and inline code. */
export function endpointsNamedIn(md) {
  const host = '(?:https://api\\.turbodocx\\.com)?';
  const patterns = [
    new RegExp(`^(${METHODS})\\s+${host}(/[^\\s\`]*)`, 'gm'),
    new RegExp(`\`(${METHODS})\\s+${host}(/[^\\s\`]*)\``, 'g'),
  ];
  const found = patterns
    .flatMap((re) => [...md.matchAll(re)])
    .sort((a, b) => a.index - b.index)
    .map((m) => endpointKey(m[1], m[2]));
  return [...new Set(found)];
}

/** "<file>: <reference id>" for each named endpoint whose reference page the file never links. */
export function missingReferenceLinks(file, pages) {
  const md = readFileSync(file, 'utf8');
  return endpointsNamedIn(md)
    .map((key) => pages.get(key))
    .filter((page) => page && !new RegExp(`/docs/API/${page.id}(?![A-Za-z0-9-])`).test(md))
    .map((page) => `${path.relative(ROOT, file)}: ${page.id}`);
}
