// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

// One Light / One Dark for every code block, readable at 4.5:1 (see code-themes.js).
const { lightCodeTheme, darkCodeTheme } = require('./code-themes');
const path = require('path');
const { ogImage } = require('./og-images');

// [item, [[], [], []]]
const apiConfig = require('./dev-docs-openapi.js');
const openApiCongfig = apiConfig.config
const logoJson = require('./logo.json')

// Doc files with `unlisted: true` in their frontmatter, relative to docs/.
const unlistedDocs = (function findUnlisted(dir) {
  const fs = require('fs');
  const path = require('path');
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return findUnlisted(file);
    if (!/\.mdx?$/.test(entry.name)) return [];
    const frontMatter = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
    return frontMatter && /^unlisted:\s*true\b/m.test(frontMatter[1])
      ? [path.relative('docs', file).split(path.sep).join('/')]
      : [];
  });
})('docs');


/** @type {import('@docusaurus/types').Config} */
const config = {
  scripts: [
    // WebMCP tools for in-browser agents (static/webmcp.js); a no-op without WebMCP.
    { src: '/webmcp.js', type: 'module', async: true },
  ],
  title: 'TurboDocx',
  tagline: 'Turbocharging your Document Workflows',
  url: 'https://docs.turbodocx.com',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: 'ignore',
  clientModules: [require.resolve('./src/clientModules/openApiAnchor.js')],
  markdown: {
    // "On this page" lists the main steps of a guide; developer pages also list their sub-sections.
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      const { DEV_BUCKETS, docsBucket } = await import('./src/utils/docsBucket.mjs');
      const page = params.filePath.split('/docs/').pop().replace(/(\/index)?(\.api|\.info)?\.mdx?$/, '');
      if (!DEV_BUCKETS.includes(docsBucket(`/docs/${page}`))) result.frontMatter.toc_max_heading_level ??= 2;
      return result;
    },
    mermaid: true,
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      const image = ogImage({ docPath: path.relative('docs', params.filePath).split(path.sep).join('/') });
      if (image && !result.frontMatter.image) result.frontMatter.image = image;
      return result;
    },
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  favicon: 'img/favicon.ico',
  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'TurboDocx',
        url: 'https://www.turbodocx.com',
        logo: 'https://docs.turbodocx.com/img/TurboDocxLogo.png',
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'TurboDocx Documentation',
        url: 'https://docs.turbodocx.com',
        publisher: {
          '@type': 'Organization',
          name: 'TurboDocx',
        },
      }),
    },
  ],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'TurboDocx', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.
  plugins: ['docusaurus-plugin-sass',
    [
      '@docusaurus/plugin-client-redirects',
      {
        // "Job Book" was renamed to "Document Package" (BE #1529). The guide's
        // filename drives its URL, so without this every previously-shared or
        // indexed link to the old page would 404.
        redirects: [
          {
            from: '/docs/Integrations/Wrike/job-books',
            to: '/docs/Integrations/Wrike/document-packages',
          },
          // Contents lists of the old single menu, now part of the Developers area.
          { from: '/docs/API/getting-started', to: '/docs/API' },
          { from: '/docs/API/endpoints', to: '/docs/API' },
          { from: '/docs/API/sdks-and-integrations', to: '/docs/SDKs' },
          { from: '/docs/API/embedded-signing', to: '/docs/TurboSign/embedded-signing' },
        ],
      },
    ],
    [
      'docusaurus-plugin-llms',
      {
        // Markdown twins: every doc page /<path> also serves /<path>.md, and
        // llms.txt links the twins. scripts/agent-markdown.mjs (postbuild) adds
        // the frontmatter and rel=alternate links and rebuilds llms-full.txt.
        // See AGENTS.md "Every doc page ships a markdown twin".
        generateLLMsTxt: true,
        // Agent entry points (Docs #291); keep in step with www's llms.txt "Agents and MCP" block.
        rootContent: [
          'Agents: the TurboDocx MCP server is at https://mcp.turbodocx.com/mcp (streamable HTTP, sign in with OAuth or send an API key as a Bearer token), see [Connect TurboDocx to Claude and Claude Code](https://docs.turbodocx.com/docs/Integrations/Claude-MCP.md). Agent skills: [Agent skills](https://docs.turbodocx.com/docs/SDKs/agent-skills.md) (`npx skills add TurboDocx/quickstart`).',
          'Machine-readable: OpenAPI spec https://docs.turbodocx.com/openapi.json, API catalog (RFC 9727) https://docs.turbodocx.com/.well-known/api-catalog, MCP server card https://docs.turbodocx.com/.well-known/mcp/server-card.json, agent skills index https://docs.turbodocx.com/.well-known/agent-skills/index.json. Any page is also served as markdown at its URL plus .md, or with Accept: text/markdown.',
        ].join('\n\n'),
        generateLLMsFullTxt: false,
        generateMarkdownFiles: true,
        docsDir: 'docs',
        includeBlog: false,
        excludeImports: true,
        removeDuplicateHeadings: true,
        // API reference pages: keep these theme components intact so scripts/api-twin.mjs (postbuild)
        // can turn their JSON props into markdown (method + URL + curl, params, body, responses).
        preserveComponents: ['MethodEndpoint', 'ParamsDetails', 'RequestSchema', 'StatusCodes'],
        // Unlisted pages are noindex and hidden from the sidebar; a twin or an
        // llms.txt entry would expose them. Drafts are skipped by the plugin.
        ignoreFiles: unlistedDocs,
      }
    ],
    [
      './docusaurus-plugin-indexnow.js',
      {
        enabled: true,
        submitOnBuild: false, // Only submit via CI/CD after deployment
        maxUrls: 100
      }
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: "apiDocs",
        docsPluginId: "classic",
        config: openApiCongfig
      },
    ],
  ],
  themes: ["docusaurus-theme-openapi-docs", "@docusaurus/theme-mermaid"],
  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          showLastUpdateTime: true,
          docItemComponent: "@theme/ApiItem",
          sidebarPath: require.resolve('./sidebars.js'),
          rehypePlugins: [require('./src/rehype/step-sections.mjs').default],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
            // 'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: false,
        ...(process.env.GTM_CONTAINER_ID && {
          googleTagManager: {
            containerId: process.env.GTM_CONTAINER_ID,
          },
        }),
        theme: {
          customCss: [...[400, 500, 600].map((weight) => require.resolve(`@fontsource/inter/${weight}.css`)), require.resolve('./src/css/custom.scss')],
        },
        sitemap: {
          // <lastmod> is each page's last commit time (deploy.yml checks out full history);
          // Google and Bing use it when it is accurate, and scripts/indexnow.mjs sends only
          // pages whose lastmod changed. Both engines ignore changefreq and priority.
          // Tests: node --test scripts/sitemap-config.test.mjs
          lastmod: 'datetime',
          changefreq: null,
          priority: null,
          // '/' is a client-side redirect to '/docs' (the real hub) and
          // carries a noindex meta tag; exclude it from the sitemap too so
          // the two signals don't conflict.
          ignorePatterns: ['/'],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/turbodocx-og.png',
      metadata: [
        { name: 'twitter:site', content: '@turbodocx' },
        { property: 'og:site_name', content: 'TurboDocx Documentation' },
        { property: 'og:type', content: 'website' },
        // Search for Agents (functions/_middleware.js); the twins carry the same values as
        // an agent: frontmatter block (scripts/agent-markdown.mjs AGENT_FRONTMATTER).
        {
          name: 'agent:instructions',
          content:
            'Use this search API to find relevant content across docs.turbodocx.com (guides, API reference, SDKs, integrations) with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.',
        },
        { name: 'agent:endpoint', content: 'https://docs.turbodocx.com/.well-known/search?q={query}' },
        { name: 'agent:method', content: 'GET' },
        { name: 'agent:documentation', content: 'https://docs.turbodocx.com/.well-known/search' },
      ],
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'TurboDocx',
        logo: { alt: '', src: 'img/mark.png', width: 28, height: 28, href: '/docs' },
        items: [
          { type: 'docSidebar', sidebarId: 'guides', label: 'Guides', className: 'dx-area dx-area--guides' },
          { type: 'docSidebar', sidebarId: 'integrations', label: 'Integrations', className: 'dx-area dx-area--integrations' },
          { type: 'docSidebar', sidebarId: 'developers', label: 'Developers', className: 'dx-area dx-area--developers' },
          { type: 'search', position: 'left' },
          { href: 'https://app.turbodocx.com', label: 'Open TurboDocx', position: 'right', className: 'dx-button dx-open-app' },
        ],
      },
      docs: { sidebar: { autoCollapseCategories: true } },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: [
          'php', 
          'csharp', 
          'java', 
          'python', 
          'javascript',
          'go',
          'ruby',
          'powershell',
          'bash'
        ],
      },
      // API reference right column: request sample tabs, in display order.
      // Try it: keep the reader's API key and org ID in memory only (the theme defaults to sessionStorage).
      api: { authPersistence: false },
      languageTabs: [
        { highlight: 'bash', language: 'curl', logoClass: 'bash' },
        { highlight: 'javascript', language: 'nodejs', logoClass: 'nodejs', variant: 'axios' },
        { highlight: 'python', language: 'python', logoClass: 'python', variant: 'requests' },
        { highlight: 'php', language: 'php', logoClass: 'php', variant: 'guzzle' },
        { highlight: 'ruby', language: 'ruby', logoClass: 'ruby' },
        { highlight: 'go', language: 'go', logoClass: 'go' },
        { highlight: 'csharp', language: 'csharp', logoClass: 'csharp', variant: 'httpclient' },
      ],
    }),
};

module.exports = config;
