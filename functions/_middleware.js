// Markdown for agents (Docs #291, DotCom #575). A page request that asks for markdown
// (`Accept: text/markdown`, as coding agents send) gets the page's twin at /<path>.md
// (the `/docs` hub and `/` get /docs.md) instead of the HTML. Browsers keep getting HTML.
// Both variants carry `Vary: Accept` so caches keep them apart. Same logic as
// www.turbodocx.com's functions/_middleware.js; keep the two in step.
// static/_routes.json limits this to page routes, so static assets never run it.
// _headers rules are not applied to responses built here, so set headers ourselves.
// Tests: node --test scripts/middleware.test.mjs

const MD_TYPE = 'text/markdown; charset=utf-8';

// Agent discovery links (keep in sync with the Link rules in static/_headers).
const LINKS = [
  '</llms.txt>; rel="describedby"',
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</openapi.json>; rel="service-desc"', // the API description (RFC 8631)
];

// q-value of a media type in an Accept header; -1 when absent.
const quality = (accept, type) => {
  const part = accept
    .split(',')
    .map((p) => p.split(';').map((s) => s.trim().toLowerCase()))
    .find(([name]) => name === type);
  if (!part) {
    return -1;
  }
  const q = part.slice(1).find((p) => p.startsWith('q='));
  return q ? Number(q.slice(2)) || 0 : 1;
};

// Markdown only when asked for explicitly and ranked at least as high as HTML,
// where HTML falls back to text/* or */* when it is not listed (RFC 9110).
export const wantsMarkdown = (accept) => {
  const md = quality(accept, 'text/markdown');
  const html = [quality(accept, 'text/html'), quality(accept, 'text/*'), quality(accept, '*/*')].find((q) => q >= 0) ?? -1;
  return md > 0 && md >= html;
};

// Pathnames stay percent-encoded, which is how the twin files are named.
export const twinPath = (pathname) => {
  const route = pathname.replace(/\/+$/, '');
  return route === '' || route === '/docs' ? '/docs.md' : `${route}.md`;
};

const withAgentHeaders = (response) => {
  const res = new Response(response.body, response);
  const vary = res.headers.get('Vary');
  if (!vary || !/\baccept\b/i.test(vary)) {
    res.headers.set('Vary', vary ? `${vary}, Accept` : 'Accept');
  }
  const link = res.headers.get('Link') ?? '';
  for (const l of LINKS) {
    if (!link.includes(l.slice(l.indexOf(';')))) {
      res.headers.append('Link', l);
    }
  }
  return res;
};

// Search for Agents: GET /.well-known/search?q={query} (or the QUERY method with a
// text/plain or JSON {"q"} body) returns the best-matching pages as markdown, so agents
// can search the site instead of crawling it. The index is built from the markdown twins
// by scripts/search-index.mjs at postbuild. Pages advertise this endpoint with agent:*
// <meta> tags (docusaurus.config.js themeConfig.metadata) and an agent: block in twin
// frontmatter. Same code as www.turbodocx.com's functions/_middleware.js; keep them in step.
const SEARCH_PATH = '/.well-known/search';
const SEARCH_INDEX = '/agent-search-index.json';
const MAX_QUERY = 200;
// QUERY bodies larger than this (or without a Content-Length) are refused unread.
const MAX_BODY = 2048;
const MAX_RESULTS = 10;
const SEARCH_HEADERS = {
  'Content-Type': MD_TYPE,
  'Accept-Query': 'text/plain, application/json',
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=300',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
};

// Same as tokenize() in scripts/search-index.mjs (the test keeps them equal).
const STOP = new Set(
  'a an and are as at be by can do does for from how i if in into is it its many me much my no not of on or our so that the their them then there this to us use used using was we what when where which who why will with you your'.split(' '),
);
const FOLD = new Map([
  ['esignature', 'signature'],
  ['esign', 'sign'],
  ['signing', 'sign'],
  ['signed', 'sign'],
  ['doc', 'document'],
  ['pricing', 'price'],
  ['cost', 'price'],
]);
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

// Edit distance at most 1 (one letter changed, added, dropped, or two neighbours swapped).
const near = (a, b) => {
  if (Math.abs(a.length - b.length) > 1) {
    return false;
  }
  let i = 0;
  while (i < a.length && a[i] === b[i]) {
    i += 1;
  }
  if (a.length === b.length) {
    return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
};

// Filled in lazily, once per index (so once per isolate), so a cold request pays only for
// what its query needs: each page's title and URL words (d.w, written by the build) as sets,
// and the typo-fix candidates by first letter.
const BRAND = 'turbodocx';
const MAX_FIXES = 3;
const caches = new WeakMap();
const cacheOf = (index) => {
  let c = caches.get(index);
  if (!c) {
    c = { title: [], slug: [], vocab: null };
    caches.set(index, c);
  }
  return c;
};
const indexed = (index, t) => index.docs.some((d) => Object.hasOwn(d.k, t));
// The indexed word one typo away that most pages have (index.v lists candidates, most pages
// first, grouped here by first letter once per index), or a fold one typo away ("pricng" -> price).
const fix = (index, c, word) => {
  if (!c.vocab) {
    c.vocab = new Map();
    for (const t of (index.v ?? '').split(' ')) {
      const group = c.vocab.get(t[0]);
      if (group) {
        group.push(t);
      } else {
        c.vocab.set(t[0], [t]);
      }
    }
  }
  const hit = (c.vocab.get(word[0]) ?? []).find((t) => near(word, t));
  if (hit) {
    return hit;
  }
  for (const [from, to] of FOLD) {
    if (near(word, from) && indexed(index, to)) {
      return to;
    }
  }
  return word;
};

// Query words as index terms: a word the index lacks is joined with its neighbour when the
// two form an indexed term ("turbo sign" -> turbosign), or, if it is long, replaced by its
// typo fix ("pyhton" -> python). Words with no match stay and simply score nothing.
const queryTerms = (index, c, q) => {
  const words = tokenize(q);
  const out = [];
  let fixes = 0;
  for (let i = 0; i < words.length; i += 1) {
    const known = indexed(index, words[i]);
    const joined = words[i] + (words[i + 1] ?? '');
    if (i + 1 < words.length && !(known && indexed(index, words[i + 1])) && indexed(index, joined)) {
      out.push(joined);
      i += 1;
    } else if (known || words[i].length < 5 || fixes >= MAX_FIXES) {
      out.push(words[i]);
    } else {
      fixes += 1;
      out.push(fix(index, c, words[i]));
    }
  }
  return [...new Set(out)];
};

// Each page scores the sum of its matched term weights (BM25F, precomputed at build), times
// how many query terms it matched, times a boost for how well the query and the page's title
// and URL slug cover each other ("pricing" -> /pricing, not every page that mentions prices).
const TITLE_BOOST = 1;
const SLUG_BOOST = 2;
export const search = (index, q) => {
  const c = cacheOf(index);
  const terms = queryTerms(index, c, q);
  const counted = terms.filter((t) => t !== BRAND).length || 1;
  const cover = (set) => {
    const n = terms.filter((t) => set.has(t)).length;
    return n === 0 ? 0 : (n / counted) * (n / set.size);
  };
  return index.docs
    .map((d, i) => {
      const hits = terms.filter((t) => Object.hasOwn(d.k, t));
      if (hits.length === 0) {
        return { d, score: 0 };
      }
      const sum = hits.reduce((s, t) => s + d.k[t], 0);
      c.title[i] ??= new Set(d.w[0].split(' '));
      c.slug[i] ??= new Set(d.w[1].split(' '));
      return { d, score: sum * hits.length * (1 + TITLE_BOOST * cover(c.title[i]) + SLUG_BOOST * cover(c.slug[i])) };
    })
    .filter((r) => r.score > 0)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS)
    .map((r) => r.d);
};

const resultLine = (d, i) => `${i + 1}. [${d.t.replaceAll(/[[\]]/g, '')}](${d.u})${d.s ? `\n   ${d.s}` : ''}`;

const searchBody = (docs) =>
  [
    '# Search results',
    // No echo of the query: a crafted link must not make this host repeat text to an agent.
    '',
    ...(docs.length > 0
      ? docs.map((d, i) => resultLine(d, i))
      : ['No results. Try fewer or different words, or browse the index at https://docs.turbodocx.com/llms.txt.']),
    '',
    'Each link is the page as markdown. Product, pricing and integration pages: https://www.turbodocx.com/.well-known/search?q={query}',
    '',
  ].join('\n');

const USAGE = `# Search for agents

Search every page on docs.turbodocx.com (guides, API reference, SDKs, integrations) and get the best matches as markdown.

- GET ${SEARCH_PATH}?q={query} (URL-encode the query)
- QUERY ${SEARCH_PATH} with a text/plain body, or application/json {"q": "..."}

Results list up to ${MAX_RESULTS} pages: title, link to the page as markdown, and a short summary.
`;

// Only real results are cacheable; errors (503 while the index loads, 400, 405) are not.
const md = (body, status = 200, extra = {}) =>
  new Response(body, { status, headers: { ...SEARCH_HEADERS, ...(status === 200 ? {} : { 'Cache-Control': 'no-store' }), ...extra } });

// Parsed once per isolate. Only the parsed result is shared: each cold request fetches
// for itself, so no request awaits I/O that belongs to another request (Workers rule).
let cachedIndex;
const loadIndex = async (env, url) => {
  if (!cachedIndex) {
    const r = await env.ASSETS.fetch(new URL(SEARCH_INDEX, url));
    if (!r.ok) {
      throw new Error(`search index ${r.status}`);
    }
    cachedIndex = await r.json();
  }
  return cachedIndex;
};

async function queryOf(request) {
  if (request.method !== 'QUERY') {
    return new URL(request.url).searchParams.get('q') ?? '';
  }
  const body = await request.text();
  if (!/application\/json/i.test(request.headers.get('Content-Type') ?? '')) {
    return body;
  }
  try {
    return String(JSON.parse(body)?.q ?? '');
  } catch {
    return '';
  }
}

export async function searchResponse(request, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: { ...SEARCH_HEADERS, 'Access-Control-Allow-Methods': 'GET, HEAD, QUERY', 'Access-Control-Allow-Headers': 'Content-Type' },
    });
  }
  if (!['GET', 'HEAD', 'QUERY'].includes(request.method)) {
    return md(USAGE, 405, { Allow: 'GET, HEAD, QUERY, OPTIONS' });
  }
  // No q at all: the usage text, which agent:documentation points at.
  if (request.method !== 'QUERY' && !new URL(request.url).searchParams.has('q')) {
    return md(USAGE);
  }
  if (request.method === 'QUERY' && !(Number(request.headers.get('Content-Length')) <= MAX_BODY)) {
    return md(USAGE, 413);
  }
  const raw = await queryOf(request);
  const q = raw.slice(0, MAX_QUERY * 2).replaceAll(/\s+/g, ' ').trim().slice(0, MAX_QUERY);
  if (!q) {
    return md(USAGE, 400);
  }
  let index;
  try {
    index = await loadIndex(env, request.url);
  } catch {
    return md('# Search unavailable\n\nThe search index could not be loaded. Try again shortly, or browse https://docs.turbodocx.com/llms.txt.\n', 503, { 'Retry-After': '60' });
  }
  // A QUERY body is not part of a URL cache key, so its results must not be cached.
  const res = md(searchBody(search(index, q)), 200, request.method === 'QUERY' ? { 'Cache-Control': 'no-store' } : {});
  return request.method === 'HEAD' ? new Response(null, res) : res;
}

export async function onRequest({ request, env, next }) {
  const { pathname } = new URL(request.url);
  if (pathname === SEARCH_PATH) {
    return searchResponse(request, env);
  }
  const isPage = (request.method === 'GET' || request.method === 'HEAD') && !/\.[a-z0-9]+$/i.test(pathname);
  if (!isPage) {
    return next();
  }
  if (wantsMarkdown(request.headers.get('Accept') ?? '')) {
    const twin = await env.ASSETS.fetch(new URL(twinPath(pathname), request.url));
    if (twin.ok) {
      const res = withAgentHeaders(twin);
      res.headers.set('Content-Type', MD_TYPE);
      return res;
    }
  }
  return withAgentHeaders(await next());
}
