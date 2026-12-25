// Search for Agents index. `agent-markdown.mjs build` writes the index (agent-search-index.json)
// from the markdown twins; functions/_middleware.js answers GET /.well-known/search?q=
// from it. Free-plan Functions get ~10 ms CPU, so the build does the heavy lifting:
// each page keeps only its top terms, pre-weighted (BM25F), and a short snippet, so a
// query is a sum of looked-up weights. Measure ranking changes with npm run search:eval.
// Same file as the other TurboDocx site's copy; keep them in step.

// oxlint-disable-next-line import/no-relative-parent-imports -- one engine for the build, the site and agents
import { tokenize } from '../src/search/core.mjs';

const TERMS_PER_PAGE = 80;
const SNIPPET = 300;
// BM25F: per-field weights on term counts, then saturation and length normalization.
const FIELDS = { title: 6, names: 6, slug: 4, description: 2, heading: 2, body: 1 };
// Names from code, such as error codes and field names: SignerRoleUnfilled, templateId.
const CODE_NAME = /\b[A-Z]?[a-z]+(?:[A-Z][a-z0-9]+)+\b/g;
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

// Pre-tokenized so a cold request does not tokenize every title and name. The brand name says
// nothing on its own site, so it is not a title or URL word.
const wordsOf = (terms) => [...new Set(terms)].join(' ');
const titleWords = (text) => wordsOf(tokenize(text).filter((t) => t !== 'turbodocx'));

// pages: [{ title, url, description, body, names?, audience? }] -> { docs: [{ t, u, s, k: { term: weight }, w: [title words, URL words], n?: [words of each name], a?: audience }], v: typo candidates }
// names: what else people call the page ("docusign", "login").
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
    const names = (p.names ?? []).join(' ');
    add(names, FIELDS.names);
    add(slugText(p.url), FIELDS.slug);
    add(p.description, FIELDS.description);
    const headings = [...prose.matchAll(/^#{1,3} (.+)$/gm)].map((m) => m[1]);
    for (const h of headings) {
      add(h, FIELDS.heading);
    }
    add(p.body, FIELDS.body);
    // Words the page is about by its own account (title, URL, summary, headings), and its code names.
    const own = new Set(tokenize([p.title, names, slugText(p.url), p.description, ...headings, ...(prose.match(CODE_NAME) ?? [])].join(' ')));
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
    // Title, URL, summary, heading and code name words always count, even common ones that fell below the cut.
    for (const t of own) {
      k[t] ??= Math.max(weight(t, w.get(t), len), 1);
    }
    // Title and URL words for the query-time title and URL match boost (see titleWords).
    return { t: p.title, u: p.url, s: snippetOf(p.description, p.body), k, w: [titleWords(p.title), titleWords(slugText(p.url))], ...(p.names && { n: p.names.map((name) => wordsOf(tokenize(name))).filter(Boolean) }), ...(p.audience && { a: p.audience }) };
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
