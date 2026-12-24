// Share image (Open Graph and X) for a doc file, by section. A page's own `image` front matter wins.
// Pages with no match use themeConfig.image. Generated index pages set `link.image` in the sidebar.
const sections = [
  [/^Integrations\/.*MCP/, 'ai-agents'],
  [/^Integrations\//, 'integrations'],
  [/^TurboDocx-Templating\//, 'templating'],
  [/^TurboSign\//, 'turbosign'],
  [/^TurboQuote\//, 'turboquote'],
  [/^Pipelines\//, 'pipelines'],
  [/^SDKs\//, 'sdks'],
  [/^API\//, 'api-reference'],
  [/^Advanced-Configuration\//, 'admin'],
];

function ogImage({ docPath }) {
  if (/(^|\/)_/.test(docPath)) return undefined; // partials have no page
  const match = sections.find(([pattern]) => pattern.test(docPath));
  return match && `/img/og/${match[1]}.png`;
}

module.exports = { ogImage };
