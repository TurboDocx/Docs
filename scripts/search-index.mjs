// Search for Agents index. `agent-markdown.mjs build` writes the index (agent-search-index.json)
// from the markdown twins; functions/_middleware.js answers GET /.well-known/search?q=
// from it. Free-plan Functions get ~10 ms CPU, so the build does the heavy lifting:
// each page keeps only its top terms, pre-weighted (BM25F), and a short snippet, so a
// query is a sum of looked-up weights. Measure ranking changes with npm run search:eval.
// tokenize() has a copy in functions/_middleware.js; scripts/middleware.test.mjs keeps them equal.
// Same file as the other TurboDocx site's copy; keep them in step.

const STOP = new Set(
  'a an and are as at be by can do does for from how i if in into is it its many me much my no not of on or our so that the their them then there this to us use used using was we what when where which who why will with you your'.split(' '),
);
// Spellings of one idea folded to one term, on both the index and the query side.
const FOLD = new Map([
  ['esignature', 'signature'],
  ['esign', 'sign'],
  ['signing', 'sign'],
  ['signed', 'sign'],
  ['doc', 'document'],
  ['pricing', 'price'],
  ['cost', 'price'],
]);

// Lowercase words, no stop words, plural "s"/"ies" dropped (templates -> template), variants folded.
const singular = (t) => {
  if (t.length > 4 && t.endsWith('ies')) {
    return `${t.slice(0, -3)}y`;
  }
  if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss')) {
    return t.slice(0, -1);
  }
  return t;
};
export const tokenize = (s) =>
  (String(s).toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => {
      const one = singular(t);
      return FOLD.get(one) ?? one;
    });

const TERMS_PER_PAGE = 80;
const SNIPPET = 300;
// BM25F: per-field weights on term counts, then saturation and length normalization.
const FIELDS = { title: 6, slug: 4, description: 2, heading: 2, body: 1 };
const K1 = 1.2;
const B = 0.75;

const snippetOf = (description, body) => {
  const para =
    body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !/^(#|!\[|\||```|[-*] \[)/.test(p)) ?? '';
  // An empty description falls back to the first paragraph.
  const text = (description === '' ? para : (description ?? para)).replaceAll(/\s+/g, ' ').trim();
  return text.length > SNIPPET ? `${text.slice(0, SNIPPET - 1).replace(/\s+\S*$/, '')}…` : text;
};

// URL path words, without the /docs/ prefix every docs page shares:
// "/docs/API/send-document-for-signature.md" -> API send document for signature.
export const slugText = (url) =>
  new URL(url).pathname
    .replace(/^\/docs\//, '/')
    .replace(/\.md$/, '')
    .replaceAll(/[/_-]+/g, ' ');

// Pre-tokenized so a cold request does not tokenize every title. The brand name says
// nothing on its own site, so it is not a title or URL word.
const titleWords = (text) => [...new Set(tokenize(text).filter((t) => t !== 'turbodocx'))].join(' ');

// pages: [{ title, url, description, body }] -> { docs: [{ t, u, s, k: { term: weight }, w: [title words, URL words] }], v: typo candidates }
export function buildSearchIndex(pages) {
  const weighted = pages.map((p) => {
    const w = new Map();
    const add = (text, n) => {
      for (const t of tokenize(text)) {
        w.set(t, (w.get(t) ?? 0) + n);
      }
    };
    // Headings outside code blocks only: a "# comment" in a bash sample is not a heading.
    const prose = p.body.replaceAll(/^(```|~~~)[\s\S]*?^\1/gm, '');
    add(p.title, FIELDS.title);
    add(slugText(p.url), FIELDS.slug);
    add(p.description, FIELDS.description);
    const headings = [...prose.matchAll(/^#{1,3} (.+)$/gm)].map((m) => m[1]);
    for (const h of headings) {
      add(h, FIELDS.heading);
    }
    add(p.body, FIELDS.body);
    // Words the page is about by its own account (title, URL, summary, headings).
    const own = new Set(tokenize([p.title, slugText(p.url), p.description, ...headings].join(' ')));
    return { w, own, len: [...w.values()].reduce((a, b) => a + b, 0) };
  });
  const df = new Map();
  for (const { w } of weighted) {
    for (const t of w.keys()) {
      df.set(t, (df.get(t) ?? 0) + 1);
    }
  }
  const n = pages.length;
  const avgLen = weighted.reduce((a, x) => a + x.len, 0) / Math.max(n, 1);
  const weight = (t, tf, len) => {
    const idf = Math.log(1 + (n - df.get(t) + 0.5) / (df.get(t) + 0.5));
    const sat = (tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * len) / avgLen));
    return Math.round(idf * sat * 10);
  };

  const docs = pages.map((p, i) => {
    const { w, own, len } = weighted[i];
    const k = Object.fromEntries(
      [...w]
        .map(([t, tf]) => [t, weight(t, tf, len)])
        .toSorted((a, b) => b[1] - a[1])
        .slice(0, TERMS_PER_PAGE),
    );
    // Title, URL, summary and heading words always count, even common ones that fell below the cut.
    for (const t of own) {
      k[t] ??= Math.max(weight(t, w.get(t), len), 1);
    }
    // Title and URL words for the query-time title and URL match boost (see titleWords).
    return { t: p.title, u: p.url, s: snippetOf(p.description, p.body), k, w: [titleWords(p.title), titleWords(slugText(p.url))] };
  });
  // Typo-fix candidates for the query side: every indexed word of 4+ letters, most pages first.
  const seen = new Map();
  for (const d of docs) {
    for (const t of Object.keys(d.k)) {
      seen.set(t, (seen.get(t) ?? 0) + 1);
    }
  }
  const v = [...seen]
    .filter(([t]) => t.length >= 4)
    .toSorted((a, b) => b[1] - a[1])
    .map(([t]) => t)
    .join(' ');
  return { docs, v };
}
