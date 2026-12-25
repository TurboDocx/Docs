# AGENTS.md

Guidance for AI agents (and humans) working in the TurboDocx **Docs** repo (Docusaurus documentation site).

## Branching rule — PRs go against `develop`, never `main`

**Always open pull requests against `develop`.** `main` is the GitHub default branch, so PRs are created against it by default — that is the mistake to avoid. `develop` is the integration branch; `main` is release-only.

- Base every feature/docs branch on `develop`.
- When opening a PR (UI or `gh pr create`), set the base to `develop` explicitly:
  ```bash
  gh pr create --base develop
  ```
- Do not target `main` unless you are cutting a release and have been told to.

## Filing issues — use the issue templates, don't write freeform

Every issue in this repo must use one of the `.github/ISSUE_TEMPLATE/` forms (`blank_issues_enabled: false`). Before running `gh issue create`, read `.github/ISSUE_TEMPLATE/` first:

- **Bug Report** (`bug-report.yml`) — for bugs / unexpected behavior.
- **Change Request** (`change-request.yml`) — SOC 2 change record. Required for Planned/Emergency changes; Standard changes (dependency bumps, low-risk edits) can skip it since the merged PR is the record on its own.

`gh issue create --title/--body/--label` does **not** fill these forms — it bypasses them and writes a blank freeform issue, even though the web UI blocks blank issues. To actually use a form from the CLI, replicate its field structure as markdown headers in `--body-file` (see the form's `body:` fields in the `.yml` for the exact labels/order), and set `--label` to match the template's `labels:` (e.g. `change` for Change Request — create the label first with `gh label create` if it doesn't exist yet).

The implementing PR should close the issue with `Closes #<issue>`.

## Adding or updating content — use the guidewright skills

When adding new docs or refreshing a guide, use the guidewright skills so screenshots and click targets stay accurate:

- **`/guidewright-capture`** — drive the live UI, capture screenshots, and draw red boxes on the exact element each step references. Use for new step-by-step guides or when the UI changed and screenshots are stale.
- **`/guidewright-review`** — walk the path a doc describes in the live product and get prioritized UX feedback. Use before shipping a new or heavily edited guide.

## Adding a page: give it an area

The site has three areas: **Guides** (using the app), **Integrations** and **Developers** (code). Every page sits in exactly one, listed by hand in `sidebars.js`; `scripts/areas.test.mjs` fails when a page is missing, listed twice, or in the wrong area.

1. Add the page to a group in `sidebars.js`. The name in the menu is the page's `sidebar_label`, or the label there.
2. Search shows a chip for each area and product. The chip comes from the page's address (`src/utils/docsBucket.mjs`); a developer page in a product folder is named `API-…` or gets a rule there.
3. Keep app steps and code on separate pages that link to each other. Do not mix them.
4. When a page or heading moves, keep the old address (redirects in `docusaurus.config.js`) and the old anchor (`{#old-id}` on a heading, or `<span id="old-id"></span>`).

### Guide pattern

- Start with one or two sentences on what the reader gets, then `<div className="dx-meta">` with a short list: time, what you need.
- `## Step 1: Do something` draws a numbered step. Put one action in each numbered line, with the picture right after it. A step with its own `###` headings is shown as plain text instead.
- Optional parts go in `<details><summary>Optional: … <small>2 min read</small></summary>`.
- Two callouts only: `:::note` (useful to know) and `:::warning` (cannot be undone, or reaches a real person).
- Pictures show example values only: no real names, emails, IDs or browser bars.

## How search works

People and AI agents share one engine, `src/search/core.mjs`. The build writes two indexes from the same pages: `agent-search-index.json` (answers `/.well-known/search?q=` in `functions/_middleware.js`) and `search-index.json` (the search window in `src/search/`).

- **A search should find a page by another name:** add the name to `src/search/names.mjs`. The menu label already counts.
- **A question needs an answer, not a page:** add it to `src/search/answers.mjs`, with the words the page must keep.
- **Before you change ranking:** add the failing search to `scripts/search-benchmark.json`, build, then run `npm run search:eval`. The right page must come first in 90% or more of searches, for app readers, developers and agents apart.
- `src/search/core.mjs`, `scripts/search-index.mjs`, `scripts/search-eval.mjs` and `functions/_middleware.js` are shared with the turbodocx.com site. Keep them in step.

## Common commands

```bash
npm start          # Docusaurus dev server
npm run build      # Build static site
npm test           # Unit tests (node:test)
npm run check:md   # Check the build's markdown twins and agent files
npm run search:eval # Score search against the benchmark (needs a build)
npm run serve      # Serve production build locally
npm run clear      # Clear Docusaurus cache
```

## Every doc page ships a markdown twin (for AI agents)

Every public doc page `/<path>` also serves `/<path>.md` as `text/markdown`, the same pattern as www.turbodocx.com and railway.com (`docs.turbodocx.com/docs/API/delete-webhook` has `docs.turbodocx.com/docs/API/delete-webhook.md`; the `/docs` hub is `/docs.md`). `llms.txt` links the `.md` URLs, `llms-full.txt` is every twin concatenated, and each HTML page advertises its twin with `<link rel="alternate" type="text/markdown" href="/<path>.md">`. Twins are not in the sitemap.

**How twins are produced (you don't write them)**
- `docusaurus-plugin-llms` (`generateMarkdownFiles: true` in `docusaurus.config.js`) writes one cleaned `.md` per doc, at the path of the page's real URL (it honors `id` and `slug`), and writes `llms.txt` pointing at the twins.
- `npm run build` then runs `scripts/agent-markdown.mjs build` as `postbuild`. It adds YAML frontmatter (`title`, `description`, `url`) from the page's H1, meta description and canonical URL, rewrites doc links (relative `./Other.md` and `/docs/...`) to absolute twin URLs using the build's `.docusaurus` doc metadata, makes images absolute, unlinks links to pages that are not built, injects the `rel="alternate"` link, and rebuilds `llms-full.txt` from the twins in `llms.txt` order.
- Excluded on purpose: `draft: true` pages (not built) and `unlisted: true` pages (noindex). The config reads `unlisted` from frontmatter, so a hidden page never gets a twin or an `llms.txt` entry. Partials (`_*.mdx`) are inlined into the pages that import them.
- OpenAPI reference pages (`docs/API/*.api.mdx`) get twins too. They are generated from `tdocxcollection.yml` (see `dev-docs-openapi.js`); the plugin keeps the theme's `<MethodEndpoint>`, `<ParamsDetails>`, `<RequestSchema>` and `<StatusCodes>` blocks (`preserveComponents`), and `scripts/api-twin.mjs` turns them into the method and URL with a curl request, parameter and body lists, and responses with their JSON examples. The postbuild check fails if a raw block is left. Hand-written prose for an endpoint lives in `api-guides/<page-id>.md`.

**What authors must do**
- Keep `title` and `description` filled in every doc's frontmatter. They become the twin's frontmatter, its H1 and summary, and the `llms.txt` entry.
- Write content that survives as plain markdown. `<Tabs>`/`<TabItem>` become a bold label line per tab followed by its content; `:::tip` style admonitions stay as raw `:::` blocks; any other React component (for example `<QuickstartSkillNudge>`) is dropped along with its props, so never put the only copy of a fact in a component prop.
- Nothing to do for new pages: the twin appears on the next build. To hide a page, use `unlisted: true` or `draft: true`.

**Checks**
- `postbuild` fails `npm run build` if any indexable doc page has no twin, a twin has no frontmatter or H1, a page is missing its `rel="alternate"` link, a twin does not match any page URL, a noindex page has a twin, or any `docs.turbodocx.com` link in `llms.txt` is not an existing `.md`. `npm run check:md` re-runs the same checks on an existing `build/` without changing it.
- CI: `.github/workflows/deploy.yml` builds every PR (that build is the gate), prints a few twins, and after each deploy (PR preview and production) requests every `.md` plus `llms.txt` and `llms-full.txt` and fails unless each returns 200 with `text/markdown` (or `text/plain` for the `.txt` files). A second step checks `Accept: text/markdown` negotiation and the agent discovery files (see "Agent discovery files").

## Agent discovery files (keep them current)

Agents and agent-readiness scanners (isitagentready.com, checked per host) discover the API, MCP server and skills from these. Background: Docs #291, TurboDocx/DotCom#575.

- **Markdown negotiation**: `functions/_middleware.js` serves a page's twin when the request sends `Accept: text/markdown` ranked at least as high as `text/html` (`/` and `/docs` get `/docs.md`), with `Vary: Accept` and the discovery `Link` rels; browsers keep HTML. `static/_routes.json` limits the Function to `/`, `/docs`, `/docs/*` and `/.well-known/search` (twins excluded; static requests are free, Function requests count against the Cloudflare allowance, so do not widen `include` without a reason). Same logic as www's middleware: change both. Tests: `node --test scripts/middleware.test.mjs` (part of `npm test`).
- **Search for Agents**: `GET /.well-known/search?q={query}` (or the `QUERY` method) in `functions/_middleware.js` returns the best-matching doc pages as markdown, from `build/agent-search-index.json` that `postbuild` writes (`scripts/search-index.mjs`, a compact index of precomputed BM25F weights: the free plan gives a Function about 10 ms of CPU). Ranking changes are measured, not eyeballed: after a build, `npm run search:eval` runs the queries in `scripts/search-benchmark.json` and fails below its targets or if a query that was first in `scripts/search-eval-baseline.json` falls out of the top 3; add a query when you fix a miss. Pages advertise it with `agent:*` `<meta>` tags (`themeConfig.metadata` in `docusaurus.config.js`) and twins with an `agent:` frontmatter block (`AGENT_FRONTMATTER` in `scripts/agent-markdown.mjs`); the build fails if either is missing. Same code as www's `/.well-known/search`: change both. The results footer points at www's search for product and pricing pages.
- **`/openapi.json`**: written by `postbuild` from `tdocxcollection.yml`; never commit a copy. www's API catalog points at it, so do not move or rename it.
- **WebMCP**: `static/webmcp.js` registers three read-only, same-origin tools for in-browser agents (`search_site`, `get_page_markdown`, `list_pages`), loaded as a module from `scripts` in `docusaurus.config.js`. A copy of www's `public/webmcp.js` (DotCom repo): only the home twin (`/docs.md`) and the tool descriptions differ, so change both. Tests: `node --test scripts/webmcp.test.mjs`.
- **`static/.well-known/poppy.json`**: the Personal Agent Protocol manifest. Not a copy of www's: `organization.domain` must be the host that serves it (`docs.turbodocx.com`), so it is checked as JSON on deploy but not for drift.
- **`static/.well-known/`** (`api-catalog`, `ai-catalog.json`, `mcp/server-card.json`, `agent-skills/index.json`, `openid-configuration`): byte-identical copies of the files in the DotCom repo (`public/.well-known/`), which is the source of truth and documents when each changes (skill shipped: run `node scripts/agent-skills-index.mjs` there; MCP server version or auth changed: edit the card there). Copy them here in the same change; the deploy fails when they drift from www. Never put a real key in the server card.
- **`static/robots.txt`**: every `User-agent` group carries `Content-Signal: search=yes, ai-input=yes, ai-train=yes`; keep it identical in meaning to www's.
- **`static/_headers`**: the `Link` rules for `/` and `/docs/*` must match `LINKS` in the middleware.
- **`llms.txt`**: the `rootContent` block in `docusaurus.config.js` (and the `llms-full.txt` header in `scripts/agent-markdown.mjs`) points at the MCP server, skills and these files; update it when any of them moves.

After changing any of these, scan `https://docs.turbodocx.com` at isitagentready.com (target: level 4) and note the result in the PR.

## Change Management (SOC 2)

This is a **public** repo. Every non-standard change is recorded as a **Change Request** issue
(`.github/ISSUE_TEMPLATE/change-request.yml`); the PR closes it with `Closes #<issue>`. Bugs use
the **Bug Report** form. Standard changes (dependency bumps, docs typos) skip the issue.

**Never reference internal repos or PRs (e.g. backend/frontend) in this public repo — it leaks
unreleased internal context.**
