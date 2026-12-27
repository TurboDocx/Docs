// API reference groups for sidebars.js. Endpoint pages are generated from tdocxcollection.yml (see
// dev-docs-openapi.js); `className` drives the small method tag shown before each endpoint name.
// The sidebar text is the page title: generated pages set sidebar_label, which wins over a label here.
const ep = (id, method) => ({ type: "doc", id: `API/${id}`, className: `api-method ${method}` });
// Every category links to a page listing its items, so each breadcrumb is a working link.
const group = (label, items) => ({
  type: "category",
  label: `API reference: ${label}`,
  collapsed: true,
  link: { type: "generated-index", image: "/img/og/api-reference.png", title: label, slug: `/API/endpoints/${label.toLowerCase()}`, description: `${label} endpoints of the TurboDocx API.` },
  items,
});

module.exports = {
  embeddedSigning: [ep("create-embedded-signing-url", "post"), ep("get-embedded-signing-settings", "get")],
  turbosign: [
    group("TurboSign", [
      ep("prepare-document-for-review", "post"),
      ep("send-document-for-signature", "post"),
      ep("get-document-status", "get"),
      ep("get-document-recipients", "get"),
      ep("send-signing-reminder", "post"),
      ep("resend-signing-email", "post"),
      ep("void-document", "post"),
      ep("download-signed-document", "get"),
      ep("get-audit-trail", "get"),
      ep("get-template-signature-setup", "get"),
    ]),
    group("Webhooks", [
      ep("list-webhook-events", "get"),
      ep("create-webhook", "post"),
      ep("list-webhooks", "get"),
      ep("get-webhook", "get"),
      ep("update-webhook", "patch"),
      ep("delete-webhook", "delete"),
      ep("test-webhook", "post"),
      ep("notify-webhook", "post"),
      ep("regenerate-webhook-secret", "post"),
      ep("list-webhook-deliveries", "get"),
      ep("get-webhook-delivery", "get"),
      ep("replay-webhook-delivery", "post"),
      ep("get-webhook-stats", "get"),
    ]),
  ],
  documents: [
    group("Templates", [
      ep("upload-template-with-optional-default-values", "post"),
      ep("extract-template-placeholders-and-generate-preview", "post"),
      ep("get-templates-and-folders", "get"),
      ep("get-template-by-id", "get"),
      ep("edit-template-metadata", "patch"),
      ep("delete-template", "delete"),
    ]),
    group("Variables", [
      ep("create-image-variable-folder", "post"),
      ep("read-variables-folder", "get"),
      ep("update-variable-by-id", "put"),
      ep("delete-variables-by-i-ds", "delete"),
    ]),
    group("Tags", [
      ep("create-tag", "post"),
      ep("read-tag", "get"),
      ep("update-tag", "put"),
      ep("delete-tags-by-i-ds", "delete"),
    ]),
    group("Deliverables", [
      ep("generate-deliverable", "post"),
      ep("list-deliverables", "get"),
      ep("get-deliverable", "get"),
      ep("update-deliverable", "patch"),
      ep("delete-deliverable", "delete"),
      ep("download-deliverable-source-file", "get"),
      ep("download-deliverable-pdf", "get"),
    ]),
  ],
};
