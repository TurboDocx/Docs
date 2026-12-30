// The contents of the three areas. Guides are for people using the app, Integrations for connecting other
// tools, Developers for code. Every page is listed here once, by hand, in the area search puts it in
// (src/utils/docsBucket.mjs); scripts/areas.test.mjs fails when a new page is not. A label only shortens
// the name in the menu: the page keeps its own title.
// @ts-check
const api = require('./docs/API/sidebar.js');

const page = (id, label) => ({ type: 'doc', id, label });
const tool = (id, label, className) => ({ type: 'doc', id, label, className: `integration-${className}` });
// A group whose name leads to a page listing what is in it. `landing` sorts that page: which guide to start
// with, the rest under headings, and where the same product's developer pages are.
const group = ({ label, slug, image, description, items, ...rest }) => ({
  type: 'category',
  label,
  link: { type: 'generated-index', slug, image: `/img/og/${image}.png`, description, title: rest.title },
  className: rest.className,
  collapsed: rest.collapsed ?? true,
  customProps: rest.landing,
  items,
});
const heading = (label, items) => ({ type: 'category', label, collapsible: false, items });

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  guides: [
    heading('Get started', [
      { type: 'link', label: 'Welcome', href: '/docs' },
      { type: 'link', label: 'Sign in and accounts', href: '/docs#sign-in-or-create-an-account' },
      page('How-to-Use-the-AI-Assistant', 'Home page and AI Assistant'),
      page('Dashboard', 'Dashboard'),
    ]),
    group({
      label: 'Documents and templates',
      title: 'TurboDocx Templating',
      slug: '/category/turbodocx-templating',
      image: 'templating',
      description: 'Build templates and generate documents with TurboDocx.',
      landing: {
        start: 'TurboDocx-Templating/How-to-Create-a-Template',
        sections: {
          'Build a template': ['TurboDocx-Templating/How-to-Create-a-Document-Template', 'TurboDocx-Templating/How-to-Create-a-Presentation-Template', 'TurboDocx-Templating/Additional-Information', 'TurboDocx-Templating/Office-Integration'],
          'Create documents': ['TurboDocx-Templating/How-to-Create-a-Deliverable', 'TurboDocx-Templating/How-to-Review-a-Returned-Copy', 'TurboDocx-Templating/Template-Troubleshooting'],
          'Set up your content': ['TurboDocx-Templating/How-to-Create-a-Knowledgebase-Entry', 'TurboDocx-Templating/Brand-Identity', 'TurboDocx-Templating/Working-with-Fonts'],
        },
        developers: ['Documents API & SDK', '/docs/category/documents-api-and-sdk'],
      },
      items: [
        page('TurboDocx-Templating/How-to-Create-a-Template', 'Create a template'),
        page('TurboDocx-Templating/How-to-Create-a-Document-Template', 'Word templates'),
        page('TurboDocx-Templating/How-to-Create-a-Presentation-Template', 'PowerPoint templates'),
        page('TurboDocx-Templating/How-to-Create-a-Deliverable', 'Create a deliverable'),
        page('TurboDocx-Templating/How-to-Review-a-Returned-Copy', 'Review a returned copy'),
        page('TurboDocx-Templating/Additional-Information', 'Variables, tips and tricks'),
        page('TurboDocx-Templating/How-to-Create-a-Knowledgebase-Entry', 'Knowledge base entries'),
        page('TurboDocx-Templating/Brand-Identity', 'Brand identity'),
        page('TurboDocx-Templating/Working-with-Fonts', 'Fonts'),
        page('TurboDocx-Templating/Office-Integration', 'Edit in Office'),
        page('TurboDocx-Templating/Template-Troubleshooting', 'Template troubleshooting'),
      ],
    }),
    group({
      label: 'TurboSign',
      slug: '/category/turbosign',
      image: 'turbosign',
      description: 'TurboSign sends documents for e-signature, tracks who has signed, and keeps the completed audit trail.',
      landing: {
        start: 'TurboSign/Setting-up-TurboSign',
        sections: {
          Send: ['TurboSign/PDF-Signature-Templates', 'TurboSign/Signature-Setups-on-Templates', 'TurboSign/Bulk-Signature-Sending', 'TurboSign/Conditional-Fields'],
          Manage: ['TurboSign/Managing-Your-Signatures', 'TurboSign/How-to-Configure-Signature-Appearance', 'TurboSign/Email-Deliverability-and-DKIM-DMARC'],
        },
        developers: ['TurboSign API & SDK', '/docs/category/turbosign-api-and-sdk'],
      },
      items: [
        page('TurboSign/Setting-up-TurboSign', 'Send a document for signature'),
        page('TurboSign/PDF-Signature-Templates', 'Use a PDF as a signature template'),
        page('TurboSign/Signature-Setups-on-Templates', 'Save a signature setup'),
        page('TurboSign/Managing-Your-Signatures', 'Manage your signatures'),
        page('TurboSign/Bulk-Signature-Sending', 'Send in bulk'),
        page('TurboSign/Conditional-Fields', 'Conditional fields'),
        page('TurboSign/How-to-Configure-Signature-Appearance', 'Signature appearance'),
        page('TurboSign/Email-Deliverability-and-DKIM-DMARC', 'Email deliverability'),
        {
          type: 'category',
          label: 'Identity verification',
          link: { type: 'doc', id: 'TurboSign/identity-verification/index' },
          items: [
            page('TurboSign/identity-verification/one-time-passcode', 'Email and SMS passcode'),
            page('TurboSign/identity-verification/external-identity-verification', 'External identity checks'),
            page('TurboSign/identity-verification/external-idv-provider-mappings', 'Provider mappings'),
          ],
        },
      ],
    }),
    group({
      label: 'TurboQuote',
      slug: '/category/turboquote',
      image: 'turboquote',
      description: 'Build, price and send quotes with TurboQuote.',
      landing: {
        start: 'TurboQuote/Creating-a-New-Quote',
        sections: {
          'Products and prices': ['TurboQuote/Adding-a-New-Product', 'TurboQuote/Bulk-Importing-from-a-Spreadsheet'],
          Quotes: ['TurboQuote/How-to-Configure-Quote-Numbering', 'TurboQuote/Prepared-By-and-Sender-Identity', 'TurboQuote/How-to-Set-Your-Quote-Sender-Information', 'TurboQuote/Renaming-a-Quote', 'TurboQuote/Quotes-Signed-After-the-Valid-Until-Date'],
        },
        developers: ['TurboQuote API & SDK', '/docs/category/turboquote-api-and-sdk'],
      },
      items: [
        page('TurboQuote/Creating-a-New-Quote', 'Create a quote'),
        page('TurboQuote/Adding-a-New-Product', 'Add a product'),
        page('TurboQuote/Bulk-Importing-from-a-Spreadsheet', 'Import from a spreadsheet'),
        page('TurboQuote/How-to-Configure-Quote-Numbering', 'Quote numbering'),
        page('TurboQuote/Prepared-By-and-Sender-Identity', 'Prepared by and sender'),
        page('TurboQuote/How-to-Set-Your-Quote-Sender-Information', 'Set your sender information'),
        page('TurboQuote/Renaming-a-Quote', 'Rename a quote'),
        page('TurboQuote/Quotes-Signed-After-the-Valid-Until-Date', 'Quotes signed late'),
      ],
    }),
    group({
      label: 'Automation',
      title: 'Pipelines',
      slug: '/category/pipelines',
      image: 'pipelines',
      description: 'Automate document workflows with TurboDocx Pipelines.',
      items: [
        page('Pipelines/TurboDocx-Pipelines', 'How Pipelines work'),
        page('Pipelines/Creating-an-E-Signature-Pipeline', 'Create an e-signature pipeline'),
        page('Pipelines/Pipeline-Notifications', 'Notifications'),
        page('Pipelines/Field-Extraction', 'Field extraction'),
        page('Pipelines/Field-Placement', 'Field placement'),
        page('Pipelines/Cloud-Connectors', 'Cloud connectors'),
        page('Pipelines/SharePoint-Pipelines-Troubleshooting-and-FAQ', 'SharePoint troubleshooting'),
      ],
    }),
    group({
      label: 'Admin and security',
      title: 'Advanced Configuration',
      slug: '/category/advanced-configuration',
      image: 'admin',
      description: 'Organization-level setup for TurboDocx.',
      items: [
        page('Advanced-Configuration/Single-Sign-On', 'Single sign-on (SSO)'),
        page('Advanced-Configuration/Domains', 'Domains'),
        page('Advanced-Configuration/SCIM-Provisioning', 'User provisioning (SCIM)'),
        page('Advanced-Configuration/Configuring-Sharepoint-or-OneDrive', 'SharePoint and OneDrive setup'),
        page('Advanced-Configuration/Advanced-Templating', 'Advanced templating'),
      ],
    }),
  ],

  integrations: [
    heading('CRM', [
      {
        type: 'category',
        label: 'Salesforce',
        className: 'integration-salesforce',
        // One overview page covers the Salesforce connection, document generation and
        // TurboSign for Salesforce; the TurboSign for Salesforce guides sit under it.
        link: { type: 'doc', id: 'Integrations/SalesForce' },
        items: [
          'Integrations/TurboSign-for-Salesforce/install',
          'Integrations/TurboSign-for-Salesforce/install-links',
          'Integrations/TurboSign-for-Salesforce/setup',
          'Integrations/TurboSign-for-Salesforce/send-and-sign',
          'Integrations/TurboSign-for-Salesforce/scripted-setup',
          'Integrations/TurboSign-for-Salesforce/troubleshooting',
        ],
      },
      tool('Integrations/Hubspot', 'HubSpot', 'hubspot'),
    ]),
    heading('Work management', [
      {
        type: 'category',
        label: 'Wrike',
        className: 'integration-wrike',
        link: { type: 'doc', id: 'Integrations/Wrike/index' },
        items: [
          {
            type: 'category',
            label: 'Get started',
            collapsed: false,
            items: [
              'Integrations/Wrike/setting-up-automation',
              'Integrations/Wrike/signature-workflow',
            ],
          },
          {
            type: 'category',
            label: 'Fill your template (Word and PowerPoint)',
            collapsed: true,
            items: [
              'Integrations/Wrike/field-mapping',
              'Integrations/Wrike/ai-variable',
              'Integrations/Wrike/table-variable',
              'Integrations/Wrike/image-variable',
            ],
          },
          {
            type: 'category',
            label: 'Generate and sign documents',
            collapsed: true,
            items: [
              'Integrations/Wrike/document-generation-automation',
              'Integrations/Wrike/signature-automation',
              'Integrations/Wrike/signature-anchors',
            ],
          },
          {
            type: 'category',
            label: 'Status decks in PowerPoint',
            collapsed: true,
            items: [
              'Integrations/Wrike/slide-automation-how-it-works',
              'Integrations/Wrike/slide-automation',
              'Integrations/Wrike/slide-automation-patterns',
              'Integrations/Wrike/slide-automation-reference',
            ],
          },
          {
            type: 'category',
            label: 'PDFs and packages',
            collapsed: true,
            items: [
              'Integrations/Wrike/convert-to-pdf',
              'Integrations/Wrike/document-packages',
            ],
          },
          'Integrations/Wrike/troubleshooting',
        ],
      },
      tool('Integrations/ConnectWise-PSA', 'ConnectWise PSA', 'connectwise'),
    ]),
    heading('Files', [
      tool('Integrations/Google-Drive', 'Google Drive', 'google-drive'),
      tool('Integrations/OneDrive-and-SharePoint', 'OneDrive and SharePoint', 'onedrive-sharepoint'),
    ]),
    heading('Meetings', [
      tool('Integrations/Zoom', 'Zoom', 'zoom'),
      tool('Integrations/Teams', 'Microsoft Teams', 'teams'),
      tool('Integrations/Fireflies', 'Fireflies AI', 'fireflies'),
    ]),
    heading('AI apps', [
      page('Integrations/MCP-Server', 'Connect AI apps with MCP'),
      page('Integrations/Claude-MCP', 'Claude and Claude Code'),
      page('Integrations/ChatGPT-MCP', 'ChatGPT'),
      page('Integrations/Microsoft-Copilot-MCP', 'Microsoft Copilot'),
      page('Integrations/Cursor-MCP', 'Cursor'),
      page('Integrations/VS-Code-MCP', 'VS Code (GitHub Copilot)'),
      page('Integrations/n8n-MCP', 'n8n'),
    ]),
    // The list of every tool: reached from the docs home and the trail on each page, not from the
    // menu. Last, so the trail of each tool goes through its own group.
    group({
      label: 'All integrations',
      title: 'Integrations',
      slug: '/category/integrations',
      image: 'integrations',
      description: 'Connect TurboDocx to the tools your team already uses.',
      className: 'dx-not-in-menu',
      items: ['SalesForce', 'Hubspot', 'Wrike/index', 'ConnectWise-PSA', 'Google-Drive', 'OneDrive-and-SharePoint', 'Zoom', 'Teams', 'Fireflies', 'MCP-Server'].map((id) => ({ type: 'ref', id: `Integrations/${id}` })),
    }),
  ],

  developers: [
    group({
      label: 'API & SDK basics',
      title: 'API',
      slug: '/API',
      image: 'api-reference',
      collapsed: false,
      description: 'Get your API key, install an SDK in your language, and make a first call.',
      items: [
        page('SDKs/index', 'Quickstart and API key'),
        page('API/turbodocx-api-documentation', 'Introduction'),
        page('SDKs/developer-mode', 'Developer Mode'),
        page('SDKs/agent-skills', 'Install with AI agents'),
        group({
          label: 'SDK by language',
          title: 'Install & configure',
          slug: '/category/sdk-install-and-configure',
          image: 'sdks',
          collapsed: false,
          description: 'Install and configure the TurboDocx SDK for your language.',
          items: [
            page('SDKs/javascript', 'JavaScript and TypeScript'),
            page('SDKs/python', 'Python'),
            page('SDKs/php', 'PHP'),
            page('SDKs/go', 'Go'),
            page('SDKs/java', 'Java'),
            page('SDKs/ruby', 'Ruby'),
          ],
        }),
      ],
    }),
    group({
      label: 'TurboSign API & SDK',
      slug: '/category/turbosign-api-and-sdk',
      image: 'turbosign',
      description: 'Send, track and embed signing from your own code, and get webhooks when something happens.',
      items: [
        page('TurboSign/API-Signatures', 'TurboSign API guide'),
        page('TurboSign/API-Bulk-Signatures', 'Bulk signatures API'),
        page('TurboSign/API-PDF-Signature-Templates', 'Send a PDF template'),
        page('TurboSign/API-Conditional-Fields', 'Conditional fields API'),
        page('TurboSign/Webhooks', 'Webhooks'),
        {
          type: 'category',
          label: 'Embedded signing',
          link: { type: 'doc', id: 'TurboSign/embedded-signing/index' },
          items: [
            page('TurboSign/embedded-signing/set-up-your-organization', 'Set up your organization'),
            group({
              label: 'Build guides',
              slug: '/TurboSign/embedded-signing/build-guides',
              image: 'turbosign',
              description: 'Step-by-step guides for building embedded signing into your app.',
              items: [{ type: 'autogenerated', dirName: 'TurboSign/embedded-signing/build' }],
            }),
            page('TurboSign/embedded-signing/passcodes', 'Passcodes'),
            page('TurboSign/identity-verification/sender-override', 'Sender override for testing'),
            page('TurboSign/embedded-signing/reference', 'Embedded signing reference'),
            ...api.embeddedSigning,
          ],
        },
        page('SDKs/turbosign', 'TurboSign SDK'),
        page('SDKs/webhooks', 'TurboWebhooks SDK'),
        ...api.turbosign,
      ],
    }),
    group({
      label: 'TurboQuote API & SDK',
      slug: '/category/turboquote-api-and-sdk',
      image: 'turboquote',
      description: 'Create and send quotes from code.',
      items: [page('SDKs/quote', 'TurboQuote SDK'), page('TurboQuote/API-Prepared-By', 'Prepared by in the API')],
    }),
    group({
      label: 'Documents API & SDK',
      slug: '/category/documents-api-and-sdk',
      image: 'templating',
      description: 'Templates, variables and generated documents from code.',
      items: [
        page('API/Deliverable-API', 'Deliverable API guide'),
        page('TurboDocx-Templating/API-Templates', 'Template generation API'),
        page('TurboDocx-Templating/ai-variable-generation', 'AI variable generation API'),
        page('API/Redline-and-Template-API', 'Redline and template API'),
        page('SDKs/deliverable', 'Deliverable SDK'),
        ...api.documents,
      ],
    }),
  ],
};
