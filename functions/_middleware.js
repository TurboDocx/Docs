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

export async function onRequest({ request, env, next }) {
  const { pathname } = new URL(request.url);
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
