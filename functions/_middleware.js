// Markdown for agents (Docs #291, DotCom #575). A page request that asks for markdown
// (`Accept: text/markdown`, as coding agents send) gets the page's twin at /<path>.md
// (the `/docs` hub and `/` get /docs.md) instead of the HTML. Browsers keep getting HTML.
// Both variants carry `Vary: Accept` so caches keep them apart. Same logic as
// www.turbodocx.com's functions/_middleware.js; keep the two in step.
// static/_routes.json limits this to page routes, so static assets never run it.
// _headers rules are not applied to responses built here, so set headers ourselves.
// Tests: node --test scripts/middleware.test.mjs

import { ANSWERS } from '../src/search/answers.mjs';
import { answerFor, MAX_RESULTS, search } from '../src/search/core.mjs';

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
// frontmatter. The ranking is src/search/core.mjs. Same code as www.turbodocx.com's functions/_middleware.js; keep them in step.
const SEARCH_PATH = '/.well-known/search';
const SEARCH_INDEX = '/agent-search-index.json';
const AUDIENCES = ['app', 'developers'];
const MAX_QUERY = 200;
// QUERY bodies larger than this (or without a Content-Length) are refused unread.
const MAX_BODY = 2048;
const SEARCH_HEADERS = {
  'Content-Type': MD_TYPE,
  'Accept-Query': 'text/plain, application/json',
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=300',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
};

const resultLine = (d, i) => `${i + 1}. [${d.t.replaceAll(/[[\]]/g, '')}](${d.u})${d.s ? `\n   ${d.s}` : ''}`;

// The written answer to the query, if there is one, as the first result in place of its page.
const withAnswer = ({ index, docs, q, audience }) => {
  const answer = answerFor({ answers: ANSWERS, query: q });
  if (!answer) {
    return docs;
  }
  const u = answer.href ?? `https://docs.turbodocx.com${answer.page}.md`;
  if (audience && index.docs.find((d) => d.u === u)?.a !== audience) {
    return docs;
  }
  return [{ t: answer.title, u, s: answer.text }, ...docs.filter((d) => d.u !== u)].slice(0, MAX_RESULTS);
};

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

Add &audience=app (steps in the app, no code) or &audience=developers (API, SDKs, webhooks) to see only those pages.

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
  if (request.method === 'QUERY' && !(Number(request.headers.get('Content-Length') ?? NaN) <= MAX_BODY)) {
    return md(USAGE, 413);
  }
  const raw = await queryOf(request);
  const q = raw.slice(0, MAX_QUERY * 2).replaceAll(/\s+/g, ' ').trim().slice(0, MAX_QUERY);
  if (!q) {
    return md(USAGE, 400);
  }
  // Optional and not advertised in agent:endpoint, which needs only q. An unknown value filters nothing.
  const asked = new URL(request.url).searchParams.get('audience');
  const audience = AUDIENCES.includes(asked) ? asked : undefined;
  let index;
  try {
    index = await loadIndex(env, request.url);
  } catch {
    return md('# Search unavailable\n\nThe search index could not be loaded. Try again shortly, or browse https://docs.turbodocx.com/llms.txt.\n', 503, { 'Retry-After': '60' });
  }
  // A QUERY body is not part of a URL cache key, so its results must not be cached.
  const res = md(searchBody(withAnswer({ index, docs: search(index, q, audience), q, audience })), 200, request.method === 'QUERY' ? { 'Cache-Control': 'no-store' } : {});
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
