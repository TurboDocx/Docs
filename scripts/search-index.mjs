// Search for Agents index. `agent-markdown.mjs build` writes out/agent-search-index.json
// from the markdown twins; functions/_middleware.js answers GET /.well-known/search?q=
// from it. Free-plan Functions get ~10 ms CPU, so the build does the heavy lifting:
// each page keeps only its top terms, pre-weighted (tf-idf), and a short snippet.
// tokenize() has a copy in functions/_middleware.js; scripts/middleware.test.mjs keeps them equal.

const STOP = new Set(
  'a an and are as at be by can do does for from how i if in into is it its me my no not of on or our so that the their them then there this to us was we what when where which who why will with you your'.split(' '),
);

// Lowercase words, no stop words, trailing plural "s" dropped (templates -> template).
export const tokenize = (s) =>
  (String(s).toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t));

const TERMS_PER_PAGE = 80;
const SNIPPET = 300;

const snippetOf = (description, body) => {
  const para =
    body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !/^(#|!\[|\||```|[-*] \[)/.test(p)) ?? '';
  const text = (description || para).replaceAll(/\s+/g, ' ').trim();
  return text.length > SNIPPET ? `${text.slice(0, SNIPPET - 1).replace(/\s+\S*$/, '')}…` : text;
};

// pages: [{ title, url, description, body }] -> { docs: [{ t, u, s, k: { term: weight } }] }
export function buildSearchIndex(pages) {
  const weighted = pages.map((p) => {
    const w = new Map();
    const add = (text, n) => {
      for (const t of tokenize(text)) {
        w.set(t, (w.get(t) ?? 0) + n);
      }
    };
    add(p.title, 8);
    add(p.description, 3);
    for (const [, h] of p.body.matchAll(/^#{1,3} (.+)$/gm)) {
      add(h, 3);
    }
    add(p.body, 1);
    return w;
  });
  const df = new Map();
  for (const w of weighted) {
    for (const t of w.keys()) {
      df.set(t, (df.get(t) ?? 0) + 1);
    }
  }
  const n = pages.length;

  const docs = pages.map((p, i) => {
    const k = Object.fromEntries(
      [...weighted[i]]
        .map(([t, tf]) => [t, Math.round((1 + Math.log(tf)) * Math.log(1 + n / df.get(t)) * 10) / 10])
        .toSorted((a, b) => b[1] - a[1])
        .slice(0, TERMS_PER_PAGE),
    );
    // Title words always count, even common ones that fell below the cut.
    for (const t of tokenize(p.title)) {
      k[t] ??= Math.round((1 + Math.log(weighted[i].get(t))) * 10) / 10;
    }
    return { t: p.title, u: p.url, s: snippetOf(p.description, p.body), k };
  });
  return { docs };
}
