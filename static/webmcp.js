// WebMCP tools for docs.turbodocx.com (https://webmachinelearning.github.io/webmcp/).
// Read-only site tools for in-browser AI agents: search, read a page's markdown twin, list
// pages. Loaded as a module script from docusaurus.config.js `scripts` (modules are deferred: it
// runs before DOMContentLoaded without waiting for React hydration, so scanners see the tools on load).
// Copy of the main site's public/webmcp.js (DotCom repo): only the home twin, the descriptions and the audience filter differ.
// A no-op in browsers without WebMCP.
// Rules: read-only, same-origin GETs only, no tool that signs up or submits a form. Never
// log, throw or send tool inputs anywhere (PostHog exception autocapture is on): invalid
// input returns { error: "<code>" } instead of throwing.
// Tests: node --test scripts/webmcp.test.mjs

const MAX_QUERY = 200; // same cap as functions/_middleware.js
const MAX_PATH = 200;
const MAX_CHARS = 100_000; // cap on markdown returned to the agent
const ANNOTATIONS = { readOnlyHint: true };

const MARKDOWN_OUTPUT = {
  type: 'object',
  properties: {
    url: { type: 'string', description: 'Absolute URL the markdown was read from' },
    markdown: { type: 'string' },
    truncated: { type: 'boolean', description: 'True when the markdown was cut to fit' },
    error: { type: 'string', description: 'Set instead of markdown when the call failed' },
  },
};

const fail = (code) => ({ error: code });

const hasControlOrSpace = (s) => [...s].some((c) => c.codePointAt(0) < 0x20 || c.codePointAt(0) === 0x7F || /\s/.test(c));

// The twin path (/docs/API/x -> /docs/API/x.md, / -> /docs.md), or null. Checks the raw string
// first: new URL() would silently resolve "..".
export function twinPath(input) {
  if (typeof input !== 'string' || input.length === 0 || input.length > MAX_PATH) {
    return null;
  }
  if (!input.startsWith('/') || input.startsWith('//') || input.includes('..') || /[\\%:@]/.test(input) || hasControlOrSpace(input)) {
    return null;
  }
  let [path] = input.split(/[?#]/);
  if (!/^[A-Za-z0-9/_.-]+$/.test(path)) {
    return null;
  }
  if (path === '/') {
    return '/docs.md';
  }
  if (path.endsWith('/')) {
    path = path.slice(0, -1);
  }
  if (path.endsWith('.md')) {
    return path;
  }
  // Another extension (.json, .png, ...) is not a page.
  return /\.[A-Za-z0-9]+$/.test(path) ? null : `${path}.md`;
}

const cleanQuery = (input) => (typeof input === 'string' ? input.replaceAll(/\s+/g, ' ').trim().slice(0, MAX_QUERY) : '');

// Same-origin GET of a markdown or text resource. Never throws.
async function readText({ env, path, accept, signal }) {
  let url;
  try {
    url = new URL(path, env.location.origin);
  } catch {
    return fail('invalid_url');
  }
  if (url.origin !== env.location.origin) {
    return fail('invalid_url');
  }
  try {
    const res = await env.fetch(url.href, { method: 'GET', headers: { Accept: accept }, credentials: 'omit', signal });
    if (!res.ok) {
      return fail(res.status === 404 ? 'not_found' : `http_${res.status}`);
    }
    const type = (res.headers.get('content-type') ?? '').toLowerCase();
    if (!type.startsWith('text/markdown') && !type.startsWith('text/plain')) {
      return fail('not_markdown');
    }
    const text = await res.text();
    const truncated = text.length > MAX_CHARS;
    return { url: url.href, markdown: truncated ? text.slice(0, MAX_CHARS) : text, truncated };
  } catch (error) {
    return fail(error?.name === 'AbortError' ? 'aborted' : 'network_error');
  }
}

const toolsFor = (env) => [
  {
    name: 'search_site',
    title: 'Search TurboDocx',
    description:
      'Search the TurboDocx documentation at docs.turbodocx.com (API reference, SDKs, integrations, how-to guides) with keywords or a natural-language question. Returns markdown listing up to 10 matching pages, each with a link to its markdown version and a short summary. Read a result with get_page_markdown.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', minLength: 1, maxLength: MAX_QUERY, description: 'Keywords or a question, e.g. "e-signature API pricing"' },
        audience: { type: 'string', enum: ['app', 'developers'], description: 'Optional: only steps in the app (no code), or only API, SDK and webhook pages' },
      },
      required: ['query'],
    },
    execute: async (input, options) => {
      const q = cleanQuery(input?.query);
      if (!q) {
        return fail('invalid_query');
      }
      const out = await readText({ env, path: `/.well-known/search?q=${encodeURIComponent(q)}${['app', 'developers'].includes(input.audience) ? `&audience=${input.audience}` : ''}`, accept: 'text/markdown', signal: options?.signal });
      return out;
    },
  },
  {
    name: 'get_page_markdown',
    title: 'Read a TurboDocx page',
    description:
      'Read a docs.turbodocx.com page as markdown. Pass the site path, e.g. "/docs" for the docs home, "/docs/API/send-document-for-signature" or a ".md" link returned by search_site. Same-site pages only.',
    inputSchema: {
      type: 'object',
      properties: {
        // No schema pattern: search_site returns absolute docs URLs, and execute() validates both forms.
        path: { type: 'string', maxLength: MAX_PATH, description: 'Site path starting with "/" (e.g. "/docs/SDKs/python") or a docs.turbodocx.com URL from search_site' },
      },
      required: ['path'],
    },
    execute: async (input, options) => {
      let raw = input?.path;
      // Accept the absolute same-site URLs search_site returns.
      if (typeof raw === 'string' && raw.startsWith(`${env.location.origin}/`)) {
        raw = raw.slice(env.location.origin.length);
      }
      const path = twinPath(raw);
      if (!path) {
        return fail('invalid_path');
      }
      const out = await readText({ env, path, accept: 'text/markdown', signal: options?.signal });
      return out;
    },
  },
  {
    name: 'list_pages',
    title: 'List TurboDocx pages',
    description:
      'List the docs.turbodocx.com pages (llms.txt): each page with its markdown URL and a one-line summary, grouped by section (API reference, SDKs, integrations, guides).',
    inputSchema: { type: 'object', properties: {} },
    execute: async (_input, options) => {
      const out = await readText({ env, path: '/llms.txt', accept: 'text/plain, text/markdown', signal: options?.signal });
      return out;
    },
  },
];

async function registerOne(api, tool) {
  try {
    await api.registerTool(tool);
  } catch {
    // Refused (duplicate name, unsupported shape): ignore it; the other tools still register.
  }
}

// Registers the tools on whichever WebMCP API the browser has; returns how many it offered.
// Detection order matches isitagentready.com's reference: the current spec (window.toolManager,
// tool with naturalLanguageProperties) first, then the flat shape Chrome ships today
// (document.modelContext or navigator.modelContext). A failed registration is ignored.
export function registerTools(env) {
  const spec = typeof env.window?.toolManager?.registerTool === 'function' ? env.window.toolManager : null;
  const flatHost = env.document?.modelContext ?? env.navigator?.modelContext;
  const flat = !spec && typeof flatHost?.registerTool === 'function' ? flatHost : null;
  if (!spec && !flat) {
    return 0;
  }
  const tools = toolsFor(env);
  for (const t of tools) {
    const shaped = spec
      ? {
          name: t.name,
          execute: t.execute,
          naturalLanguageProperties: {
            title: t.title,
            description: t.description,
            inputSchema: t.inputSchema,
            outputSchema: MARKDOWN_OUTPUT,
            annotations: ANNOTATIONS,
          },
        }
      : { ...t, outputSchema: MARKDOWN_OUTPUT, annotations: ANNOTATIONS };
    // Not awaited (registerOne never rejects): one refused tool must not stop the others.
    // oxlint-disable-next-line typescript/no-floating-promises -- registerOne never rejects; awaiting would serialize registration
    registerOne(spec ?? flat, shaped);
  }
  return tools.length;
}

registerTools({ window: globalThis.window, document: globalThis.document, navigator: globalThis.navigator, location: globalThis.location, fetch: globalThis.fetch?.bind(globalThis) });
