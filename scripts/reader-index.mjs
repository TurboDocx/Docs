// What the search window needs on top of the agents' index (search-index.mjs): each page's chip,
// breadcrumb, API method and sections. `agent-markdown.mjs build` writes it as search-index.json.
import { docsBucket } from '../src/utils/docsBucket.mjs';
import { NAMES } from '../src/search/names.mjs';

const EXCERPT = 160;
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(Number.parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replaceAll('&quot;', '"')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&');
const textOf = (html) => decode(html.replaceAll(/<[^>]*>/g, '')).replaceAll(/[\u200B\s]+/g, ' ').trim();
// Markdown to plain words, cut at a word.
const plain = (md) => {
  const text = md
    .replaceAll(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replaceAll(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replaceAll(/<[^>]+>/g, '')
    .replaceAll(/\*\*|__|`|^\s*(?:[-*>]|\d+\.)\s+/gm, '')
    .replaceAll(/\s+/g, ' ')
    .trim();
  return text.length > EXCERPT ? `${text.slice(0, EXCERPT - 1).replace(/\s+\S*$/, '')}…` : text;
};
const firstText = (md) =>
  plain(
    md
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !/^(#|!\[|\||:::|```|~~~|---)/.test(p) && plain(p)) ?? '',
  );
// Emoji and symbols some headings start with say nothing in a result list.
const heading = (s) => s.replace(/^[^\p{L}\p{N}("'/]+/u, '');

// The page's own headings with the ids the browser jumps to, and the first words under each.
function sections({ html, body }) {
  const under = new Map();
  const parts = body.replaceAll(/^(```|~~~)[\s\S]*?^\1/gm, '').split(/^#{2,3} (.+)$/m);
  for (let i = 1; i < parts.length; i += 2) {
    const key = plain(parts[i]).toLowerCase();
    under.set(key, [...(under.get(key) ?? []), firstText(parts[i + 1])]);
  }
  return [...html.matchAll(/<h[23] class="anchor[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<a href="#/g)]
    .map(([, id, inner]) => [heading(textOf(inner)), id, under.get(textOf(inner).toLowerCase())?.shift() ?? ''])
    .filter(([text]) => text);
}

const trail = (html) =>
  [...(html.match(/<nav class="theme-doc-breadcrumbs[\s\S]*?<\/nav>/)?.[0] ?? '').matchAll(/<(?:a|span) class="breadcrumbs__link"[^>]*>(?:<span[^>]*>)?([^<]+)/g)].map((m) => decode(m[1]));

// A page's other names: the hand-written ones, and what the menu calls it (the end of its breadcrumb).
export function namesFor({ route, html, title }) {
  const label = trail(html).at(-1);
  const own = label && label !== title && !['Overview', 'Introduction'].includes(label) ? [label] : [];
  const names = [...(NAMES[route] ?? []), ...own];
  return names.length > 0 ? names : undefined;
}

// index: the agents' index; pages: [{ route, html, body }] in the same order.
export function buildReaderIndex({ index, pages }) {
  return {
    v: index.v,
    docs: index.docs.map(({ s, ...doc }, i) => {
      const { route, html, body } = pages[i];
      const method = body.match(/^`(GET|POST|PUT|PATCH|DELETE) https?:/m)?.[1];
      return { ...doc, u: route, d: s, b: docsBucket(route), c: trail(html).slice(0, -1), h: sections({ html, body }), ...(method && { m: method }) };
    }),
  };
}
