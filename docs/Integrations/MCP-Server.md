---
title: Connect TurboDocx to AI Apps with MCP
sidebar_label: MCP Server (AI Apps)
sidebar_position: 1
slug: /Integrations/mcp-server
description: Connect Claude, ChatGPT, Microsoft Copilot, Claude Code, Cursor, VS Code, n8n or any Model Context Protocol client to TurboDocx. Generate documents from Word, Google Docs, PowerPoint and Google Slides templates, send them for e-signature and build quotes from your AI app.
keywords:
  - turbodocx mcp
  - mcp server
  - model context protocol
  - remote mcp server
  - mcp oauth
  - claude mcp
  - chatgpt mcp
  - copilot studio mcp
  - claude code mcp
  - cursor mcp
  - vs code mcp
  - n8n mcp
  - ai agent document generation
  - ai agent e-signature
  - turbosign mcp
  - turboquote mcp
  - streamable http mcp
  - mcp api key
  - knowledge base drift
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Connect TurboDocx to AI Apps with MCP

TurboDocx runs a remote [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server, so AI apps such as Claude, ChatGPT, Microsoft Copilot and Cursor can work in your TurboDocx organization directly. Once connected, you can ask your AI app in plain words to fill a template, send a document for e-signature, check who still has to sign, or build and send a quote, and it calls TurboDocx for you.

Your AI app brings its own model. The server gives it your organization's data and actions plus short written procedures for each area. It does not write content for you.

## Which AI app do you use?

Most apps connect by **signing in** with your TurboDocx account: nothing to copy, and the app acts as you. Developer tools and automations connect with an **API key**.

| AI app | How it connects | Setup guide |
| --- | --- | --- |
| Claude (web, desktop and mobile) | Sign in or API key | [Connect TurboDocx to Claude](./Claude-MCP.md) |
| ChatGPT | Sign in | [Connect TurboDocx to ChatGPT](./ChatGPT-MCP.md) |
| Microsoft Copilot (Copilot Studio) | Sign in or API key | [Connect TurboDocx to Microsoft Copilot](./Microsoft-Copilot-MCP.md) |
| Claude Code | Sign in or API key | [Connect TurboDocx to Claude Code](./Claude-MCP.md#how-do-i-connect-turbodocx-to-claude-code) |
| Cursor | API key | [Connect TurboDocx to Cursor](./Cursor-MCP.md) |
| VS Code (GitHub Copilot) | API key | [Connect TurboDocx to VS Code](./VS-Code-MCP.md) |
| n8n AI Agent | API key | [Connect TurboDocx to n8n](./n8n-MCP.md) |
| Any other MCP client | API key | [Connect your AI app](#connect-your-ai-app) below |

:::tip The quickest way: copy the steps from TurboDocx
In TurboDocx, click **Use in your AI tools** at the top right of the Assistant home. Pick your app, and the panel shows its steps with the server URL and every other value ready to copy. Administrators can create an API key right in the panel.

![The Use in your AI tools button at the top right of the TurboDocx Assistant home](/img/ai_tools_panel/01_button.png)
:::

## What you need

- A TurboDocx account in the organization you want to connect. Apps that sign in need nothing else.
- For an API key instead: a TurboDocx **API key** for that organization. To create one, open TurboDocx, click your avatar, then **Settings**, then **API keys** (under **Developers**). The key works with the role it was given (administrator, contributor, user or viewer), so pick the role that matches what the AI app should be allowed to do. A viewer key can read but cannot send or change anything.
- An MCP client that supports the **Streamable HTTP** transport. With an API key, the client must also let you set a request header.

## Server address

```
https://mcp.turbodocx.com/mcp
```

The server speaks JSON-RPC 2.0 over Streamable HTTP with `POST` requests. It is stateless: it does not issue an `Mcp-Session-Id`, so every request carries its own `Authorization` header. If you open the address in a browser (a `GET`), you are redirected to the TurboDocx website. That is expected and doesn't mean the server is down.

## Authentication

The server accepts a Bearer token in the `Authorization` header. It does not read cookies.

### API key

```http
Authorization: Bearer <YOUR_TURBODOCX_API_KEY>
```

**You don't choose the organization with an API key.** Every key belongs to exactly one organization, and the server always uses that organization. If you send an `x-rapiddocx-org-id` header with an API key, the server ignores it, so a prompt or a misconfigured header can't point the AI app at another organization. To work in a different organization, use a key created in that organization.

### OAuth discovery

The server also publishes OAuth 2.0 Protected Resource Metadata ([RFC 9728](https://www.rfc-editor.org/rfc/rfc9728)), so MCP clients can find out where to sign in:

- Any `401` response includes `WWW-Authenticate: Bearer resource_metadata="<metadata URL>", scope="openid profile email offline_access"`.
- The metadata document is public JSON:

```bash
curl https://mcp.turbodocx.com/mcp/.well-known/oauth-protected-resource
```

```json
{
  "resource": "https://mcp.turbodocx.com/mcp",
  "authorization_servers": ["<TurboDocx sign-in server>"],
  "bearer_methods_supported": ["header"],
  "scopes_supported": ["openid", "profile", "email", "offline_access"]
}
```

A client that signs in this way sends the resulting access token as `Authorization: Bearer <access token>`. Unlike an API key, a signed-in user token doesn't pick an organization by itself: the request must also carry `x-rapiddocx-org-id: <YOUR_ORGANIZATION_ID>`, and the user must be an active member of that organization. You can copy your organization ID from **Settings**, then **Features and integrations**.

:::tip Apps that sign in on their own
Apps that register themselves and sign in (for example, custom connectors in claude.ai or ChatGPT) don't send `x-rapiddocx-org-id`. Their first request answers with a link to approve the app instead of acting. Open it, check the app's name and the address it signs in from, pick the organization and click **Approve**; from then on the app works as you in that organization, and you can revoke it under **Connected apps** in your profile menu. See [Connect TurboDocx to Claude](./Claude-MCP.md#how-do-i-connect-by-signing-in-instead-of-using-an-api-key).
:::

## Connect your AI app

In every example, replace the placeholder with your API key, or better, keep the key in an environment variable. Never commit an API key to a repository.

<Tabs groupId="mcp-client">
<TabItem value="claude-code" label="Claude Code" default>

Add the server from your terminal:

```bash
export TURBODOCX_API_KEY="<YOUR_TURBODOCX_API_KEY>"

claude mcp add --transport http turbodocx https://mcp.turbodocx.com/mcp \
  --header "Authorization: Bearer $TURBODOCX_API_KEY"
```

Or commit a project `.mcp.json` that reads the key from the environment, so the key itself stays out of the file:

```json
{
  "mcpServers": {
    "turbodocx": {
      "type": "http",
      "url": "https://mcp.turbodocx.com/mcp",
      "headers": {
        "Authorization": "Bearer ${TURBODOCX_API_KEY}"
      }
    }
  }
}
```

Run `/mcp` inside Claude Code to check that `turbodocx` shows as connected.

</TabItem>
<TabItem value="claude-desktop" label="Claude Desktop">

Claude Desktop's config file starts local servers, so use the [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) bridge (it needs Node.js) to reach the TurboDocx server with your API key. Open **Settings**, then **Developer**, then **Edit Config**, and add:

```json
{
  "mcpServers": {
    "turbodocx": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.turbodocx.com/mcp",
        "--header",
        "Authorization:${TURBODOCX_AUTH_HEADER}"
      ],
      "env": {
        "TURBODOCX_AUTH_HEADER": "Bearer <YOUR_TURBODOCX_API_KEY>"
      }
    }
  }
}
```

The header value is passed through `env` because some systems split command arguments on spaces. Restart Claude Desktop afterwards.

</TabItem>
<TabItem value="cursor" label="Cursor">

Add to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "turbodocx": {
      "url": "https://mcp.turbodocx.com/mcp",
      "headers": {
        "Authorization": "Bearer ${env:TURBODOCX_API_KEY}"
      }
    }
  }
}
```

</TabItem>
<TabItem value="vscode" label="VS Code">

Add to `.vscode/mcp.json`. VS Code asks for the key once and stores it securely:

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "turbodocx-api-key",
      "description": "TurboDocx API key",
      "password": true
    }
  ],
  "servers": {
    "turbodocx": {
      "type": "http",
      "url": "https://mcp.turbodocx.com/mcp",
      "headers": {
        "Authorization": "Bearer ${input:turbodocx-api-key}"
      }
    }
  }
}
```

</TabItem>
<TabItem value="generic" label="Any MCP client">

Use these settings in any client that supports remote servers. The **Other apps and agents** tab of the **Use in your AI tools** panel shows the same values ready to copy.

![The Use in your AI tools panel with the Other apps and agents tab selected](/img/ai_tools_panel/11_other_apps.png)



| Setting   | Value                                         |
| --------- | --------------------------------------------- |
| Transport | Streamable HTTP                               |
| URL       | `https://mcp.turbodocx.com/mcp`               |
| Header    | `Authorization: Bearer <YOUR_TURBODOCX_API_KEY>` |

To connect from your own code, use the official TypeScript SDK (`npm install @modelcontextprotocol/sdk`):

```js
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const transport = new StreamableHTTPClientTransport(
  new URL("https://mcp.turbodocx.com/mcp"),
  { requestInit: { headers: { Authorization: `Bearer ${process.env.TURBODOCX_API_KEY}` } } }
);

const client = new Client({ name: "my-app", version: "1.0.0" });
await client.connect(transport);

const { tools } = await client.listTools();
console.log(tools.map((tool) => tool.name));

const templates = await client.callTool({ name: "turbodocx_list_templates", arguments: {} });
console.log(templates.structuredContent); // { total, count, offset, templates, has_more }

await client.close();
```

</TabItem>
<TabItem value="curl" label="curl (raw JSON-RPC)">

Requests must accept both JSON and server-sent events, or the server answers `406 Not Acceptable`:

```bash
curl -X POST https://mcp.turbodocx.com/mcp \
  -H "Authorization: Bearer $TURBODOCX_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"turbodocx_list_templates","arguments":{}}}'
```

The reply comes back as a server-sent event (`event: message` followed by a `data:` line holding the JSON-RPC result).

</TabItem>
</Tabs>

### Check the connection

Ask your AI app something read-only first, for example "List my TurboDocx templates" or "Which signature documents are still waiting on someone?". You should see it call `turbodocx_list_templates` or `turbosign_list_documents` and answer from your organization's data.

## What your AI app can do

When it connects, your AI app receives short instructions that tell it how TurboDocx works, and it can pull the full procedure for an area with the `turbodocx_guide` tool. The server also offers three prompts that start a task with the right procedure: `draft_document`, `prepare_for_signature` and `quote_from_notes`.

Every tool is scoped to the organization of your API key, and the organization is never a tool argument. Tools marked **Read-only** never change anything. Tools marked **Destructive** send email, or cancel, archive or remove something. Some tools that aren't marked destructive still have real effects (such as spending a signature credit), so see [Actions that have real effects](#actions-that-have-real-effects).

### Getting started

| Tool | What it does |
| --- | --- |
| `turbodocx_guide` | Read-only. Returns the step-by-step procedure for `overview`, `documents`, `signatures`, `quotes` or `templates`. |
| `turbodocx_status` | Read-only. One snapshot of what's in flight across signatures, quotes and documents. |

### Signatures (TurboSign)

| Tool | What it does |
| --- | --- |
| `turbosign_list_documents` | Read-only. Lists signature documents, with filters and pagination. |
| `turbosign_get_status` | Read-only. Shows a document's status and who has signed. |
| `turbosign_get_audit_trail` | Read-only. Returns the document's audit trail. |
| `turbosign_download_document` | Read-only. Returns a TurboDocx download link for the signed PDF of a completed document, valid for 24 hours. |
| `turbosign_find_signature_places` | Read-only. Finds where people sign on an uploaded PDF or Word file. |
| `turbosign_propose_signature_places` | Creates an editable draft of signature places for an uploaded file. |
| `turbosign_update_signature_places` | Corrects the signature places in a draft. |
| `turbosign_create_review_link` | Prepares a document for review without emailing anyone. Uses a signature credit. |
| `turbosign_send_prepared_document` | Destructive. Sends a document you already prepared for review, exactly as prepared. |
| `turbosign_send_signature` | Destructive. Sends a document to recipients for signature. Emails them. |
| `turbosign_resend_email` | Destructive. Resends the signature request email to recipients who haven't signed yet. |
| `turbosign_change_recipient_email` | Destructive. Fixes a signer's email address and sends them a new signing request when it is their turn. |
| `turbosign_send_reminder` | Destructive. Sends a reminder to everyone who hasn't signed yet. |
| `turbosign_void_document` | Destructive. Voids a signature document so it can no longer be signed. |

### Documents from templates

| Tool | What it does |
| --- | --- |
| `turbodocx_list_templates` | Read-only. Lists your organization's active templates. Takes an optional `folder_id` to list only the templates in one folder. |
| `turbodocx_get_template_schema` | Read-only. Lists the variables (placeholders) a template expects. |
| `turbodocx_usual_values` | Read-only. Shows what your organization usually puts in each field of a template. |
| `turbodocx_generate_deliverable` | Generates a new document from a template and variable values, and returns a TurboDocx download link valid for 24 hours. |
| `turbodocx_list_deliverables` | Read-only. Lists documents generated earlier. |
| `turbodocx_get_deliverable` | Read-only. Returns a document's details, with an optional TurboDocx download link valid for 24 hours. |
| `turbodocx_update_deliverable` | Changes a document's name, description, folder or tags. |

### Your own files and templates

| Tool | What it does |
| --- | --- |
| `turbodocx_request_upload` | Returns a single-use link (valid 15 minutes) to upload a `.docx` or PDF of up to 25 MB. |
| `turbodocx_read_document` | Read-only. Reads an uploaded document or a generated one, paragraph by paragraph. |
| `turbodocx_templatize_document` | Turns an uploaded Word document into a TurboDocx template. |
| `turbodocx_edit_document` | Edits an uploaded Word document and saves the result in TurboDocx. |
| `turbodocx_create_template_from_html` | Creates a template from HTML. |
| `turbodocx_read_template_html` | Read-only. Returns the HTML of a template made in chat, so its formatting can be changed. |
| `turbodocx_edit_template_text` | Replaces text in a saved template, as a new version. |

To give the server a file, your AI app calls `turbodocx_request_upload`, uploads the file with a multipart `POST` to the returned `upload_url` (form field `file`, no other credentials needed), then passes the returned `upload_id` to the next tool.

### Reviews and returned copies

| Tool | What it does |
| --- | --- |
| `turbodocx_review_returned_document` | Read-only. Compares an edited copy of a generated document with the original and lists the changes. |
| `turbodocx_apply_redline` | Applies the changes you accepted from a returned copy. |
| `turbodocx_write_review` | Writes a review into a copy of a document as Word comments and tracked changes. |

### Knowledge base

| Tool | What it does |
| --- | --- |
| `turbodocx_kb_list` | Read-only. Searches or lists your organization's approved, reusable content. |
| `turbodocx_kb_get_entry` | Read-only. Reads one entry in full by `variable_map_id`, with its options, fill-in fields and `version`. Long entries come back a page at a time (`offset`, `next_offset`). |
| `turbodocx_kb_create_entry` | Saves sections as new knowledge base entries. An entry can be text, rich text, markdown or an image, or a stack or select of 1 to 10 options. An existing placeholder is skipped, never overwritten. |
| `turbodocx_kb_update_entry` | Changes one entry: its text (find and replace, or the whole text), name, description or placeholder, its options and default, its fill-in fields, or its type. Needs `expected_version` from `turbodocx_kb_get_entry`. |
| `turbodocx_kb_delete_entry` | Destructive. Deletes one whole entry, with its options and fill-in fields. Needs `variable_map_id` and `expected_version`. To remove one option, use `turbodocx_kb_update_entry`. |
| `turbodocx_kb_drift` | Read-only. Shows which templates follow an entry through its placeholder and which hold their own copy of its clause. See [Check knowledge base drift](#check-knowledge-base-drift). |
| `turbodocx_kb_swap_drift` | Replaces a template's own copy of a clause with the entry's placeholder, so the template follows the entry from now on. |

Creating, changing and deleting entries, and swapping a copy, need the **administrator** or **contributor** role. A **user** can search and read entries.

### Template folders

| Tool | What it does |
| --- | --- |
| `turbodocx_list_folders` | Read-only. Lists your folders with `folder_id`, name, description, `template_count` and `entry_count`, plus the number of templates in no folder. Optional `search`, `limit` and `offset`. |
| `turbodocx_create_folder` | Creates a folder. `name` is 3 to 255 characters, `description` is optional. A name already in use is allowed and returns a warning. |
| `turbodocx_update_folder` | Renames a folder or changes its description. Needs `folder_id` and at least one of `name` or `description`. |
| `turbodocx_delete_folder` | Destructive. Deletes a folder by `folder_id`. A folder that still holds templates or knowledge base entries is not deleted. |
| `turbodocx_move_template` | Moves one template into a folder, or out of every folder with `folder_id` set to `"none"`. A template that is open for editing, or already in that folder, is not moved. |

Every role can list folders. Creating, changing and deleting folders, and moving templates, need the **administrator** or **contributor** role.

Folders and templates are always picked by id, never by name. Call `turbodocx_list_folders` and `turbodocx_list_templates` first.

### Read and edit knowledge base entries

An entry is read first, then changed, so your AI app never overwrites newer work.

```mermaid
flowchart LR
    A["turbodocx_kb_get_entry<br/>returns version"] --> B["turbodocx_kb_update_entry<br/>or _delete_entry<br/>with expected_version"]
    B -->|Entry unchanged| C["Saved"]
    B -->|Entry changed since the read| D["Refused: read again"]
```

1. **Read.** Call `turbodocx_kb_get_entry`. The returned `version` identifies exactly what your AI app saw.
2. **Change.** Call `turbodocx_kb_update_entry` (or `turbodocx_kb_delete_entry`) with that `version` as `expected_version`. A call without it is refused.
3. **If the entry changed in between**, nothing is saved and the AI app is told to read it again.

Some rules your AI app follows:

- Options of a stack or select are named by `item_id`, never by their text.
- To change the mode (single, stack, select), the call sends `mode` on its own. Going to a single entry keeps one option, so the AI app asks you which one. A select needs the default option you name.
- A new `{token}` in a rich text entry needs a default value.
- Entries cannot move between everywhere and a folder: delete the entry and create it again.
- Entries created through a Wrike integration cannot be changed or deleted here.

In the TurboDocx app (the AI Assistant), every write shows an approval card first. See [Edit saved answers and folders](../How-to-Use-the-AI-Assistant.md#edit-saved-answers-and-folders). In other AI apps the tool runs when it is called, so your AI app should tell you exactly what will change and wait for your yes. Where your AI app shows TurboDocx cards, it calls `turbodocx_prepare_action` so you get the same card.

### Quotes (TurboQuote)

| Tool | What it does |
| --- | --- |
| `turboquote_list_quotes` | Read-only. Lists quotes, with filters on status, company, contact and currency. |
| `turboquote_get_quote` | Read-only. Returns a quote with its line items, company and contact. |
| `turboquote_get_quote_pdf` | Read-only. Renders the quote as a PDF and returns a TurboDocx download link, valid for 24 hours. |
| `turboquote_create_quote_with_items` | Creates a quote with its line items in one call. |
| `turboquote_create_quote` | Creates a quote header without line items. |
| `turboquote_update_quote` | Changes a draft quote's header (customer, price book, name, tax and so on). |
| `turboquote_duplicate_quote` | Copies a quote and its line items into a new draft. |
| `turboquote_add_line_items` | Adds line items to an existing draft quote. |
| `turboquote_update_line_item` | Changes one line item on a draft quote. |
| `turboquote_remove_line_item` | Destructive. Removes one line item from a draft quote. |
| `turboquote_send_quote` | Destructive. Sends the quote for signature. Generates the PDF and emails the recipient. |
| `turboquote_send_with_deliverable` | Destructive. Sends the quote together with one of your documents (for example a statement of work) for signature. |
| `turboquote_void_quote` | Destructive. Voids a quote, and its signature request if it was already sent. |
| `turboquote_delete_quote` | Destructive. Deletes a quote the customer never has to act on, such as a draft. |

### Quote catalog (products, price books, bundles, categories)

| Tool | What it does |
| --- | --- |
| `turboquote_list_products` | Read-only. Lists catalog products, with a name search. |
| `turboquote_get_product` | Read-only. Returns one product in full. |
| `turboquote_create_product` | Adds a product to the catalog and to every active price book. |
| `turboquote_update_product` | Changes a product. |
| `turboquote_archive_product` | Destructive. Archives a product (hidden, not erased). |
| `turboquote_list_pricebooks` | Read-only. Lists price books. |
| `turboquote_get_pricebook` | Read-only. Returns one price book with its product prices. |
| `turboquote_create_pricebook` | Creates a price book. |
| `turboquote_update_pricebook` | Changes a price book or a product's price in it. |
| `turboquote_archive_pricebook` | Destructive. Archives a price book. Existing quotes keep their prices. |
| `turboquote_list_bundles` | Read-only. Lists product bundles. |
| `turboquote_get_bundle` | Read-only. Returns one bundle with its items. |
| `turboquote_create_bundle` | Creates a bundle of catalog products. |
| `turboquote_update_bundle` | Changes a bundle. |
| `turboquote_archive_bundle` | Destructive. Archives a bundle. Existing quotes are not changed. |
| `turboquote_list_types` | Read-only. Lists categories: product categories, price book types, company industries and bundle categories. |
| `turboquote_create_type` | Adds an entry to one of those category lists. |
| `turboquote_update_type` | Renames a category entry (administrators only). |
| `turboquote_archive_type` | Destructive. Archives a category entry (administrators only). |

### Quote customers

| Tool | What it does |
| --- | --- |
| `turboquote_list_companies` | Read-only. Lists customer companies. |
| `turboquote_create_company` | Creates a customer company. |
| `turboquote_update_company` | Changes a customer company. |
| `turboquote_list_contacts` | Read-only. Lists contacts (people at customer companies). |
| `turboquote_create_contact` | Creates a contact. |
| `turboquote_update_contact` | Changes a contact. |

### What the server doesn't do

- **Upload a ready-made template file.** No tool takes a `.docx` or `.pptx` template as-is. Use the template upload in the app or the REST API, or have the AI app create one from an uploaded Word document (`turbodocx_templatize_document`) or from HTML.
- **Manage API keys, organizations or users.**

## Check knowledge base drift

### What is knowledge base drift?

A template can get a clause from your knowledge base in two ways:

- **It uses the entry's placeholder**, for example `{payment_terms}`. The template follows the entry. When you change the entry, every new document from that template gets the new wording.
- **It holds its own copy.** Someone pasted the clause wording into the template instead of the placeholder. The template keeps that old text. When you change the entry, the change does not reach this template, and over time its wording drifts away from the approved version.

A drift check finds the second kind, so your updated wording does not quietly stay out of some templates.

![Diagram: a knowledge base entry reaches Template A through its placeholder, so Template A gets the new wording. Template B holds a pasted copy, so the change does not reach it and it keeps the old wording. Swapping the copy for the placeholder makes Template B follow the entry.](/img/kb_drift/follows-vs-own-copy.png)

### How do I check an entry for drift?

**On the knowledge base card.** In AI apps that show TurboDocx cards (for example Claude), the knowledge base card has a **Check drift** button on each entry. Click it to see the drift report for that entry. The check only reads: it changes nothing.

**In words.** In any AI app, ask for example: *Which templates have their own copy of our payment terms?* Your AI app calls `turbodocx_kb_drift` and tells you what it found.

The report on the card has three parts. This is a text sketch of its layout, not a screenshot:

```text
Payment Terms                                {payment_terms}

Follows this entry
  Master Services Agreement                  [Open in TurboDocx]

Holds its own copy
  Statement of Work
    Drifted · 82% similar
    Word file              Can be swapped    [Ask to swap] [Open in TurboDocx]
  Order Form
    Exact copy
    Editor template        (reason it cannot be swapped)

Checked 24 templates   More not checked                 [Refresh]
```

1. **Follows this entry.** Templates that use the entry by its placeholder. They pick up any change to the entry on their own. If none do, the card says *No template uses this entry.*
2. **Holds its own copy.** Templates that hold a pasted copy of the clause. Each row shows:
   - how close the copy is: **Exact copy** (word for word the same, so it has not drifted yet, but it will not follow future changes) or **Drifted · N% similar**
   - the kind of template: **Word file** or **Editor template**
   - either a **Can be swapped** badge with an **Ask to swap** button, or the reason the copy cannot be swapped

   If no template holds a copy, the card says *No copies found. No template holds its own copy, so nothing has drifted.*
3. **The footer.** **Checked N templates** says how many templates were scanned. **More not checked** appears when the scan reached its limit, so some templates were not looked at. **Refresh** runs the check again.

**Open in TurboDocx** opens that template in TurboDocx. It appears when your AI app lets the card open links.

### How does a drift check work for a stack or select?

For a stack or select, **Follows this entry** lists the templates that use the entry's own placeholder. Below it, the report has a section for each option (**Option 1**, **Option 2** and so on), with the templates that hold a copy of that option's text. Each option has its own **Check drift** button to check just that option.

- Image options are not compared. They show **Skipped (image).**
- A copy of a single option cannot be swapped yet. It shows *Swapping a stack option is not supported yet.* Change that template by hand.

### How do I make a template follow the entry again?

Replace the template's pasted copy with the entry's placeholder. After that, the template follows the entry like any other.

**On the card.** Click **Ask to swap** on a copy marked **Can be swapped**. This changes nothing by itself. It posts a request in the chat, for example *Swap the copy in "Statement of Work" for the "Payment Terms" entry*, and the card shows *Asked in the chat.* Your AI app then prepares the swap. **Ask to swap** appears when your AI app lets the card post messages.

**In words.** Ask, for example: *Replace the copy in the Master Services Agreement with the knowledge base entry.*

Your AI app calls `turbodocx_kb_swap_drift` for that one copy. Where your AI app shows TurboDocx cards, the swap stops at an approval card, and nothing is saved until you approve it. In other AI apps the tool runs when it is called, so your AI app should tell you which template and which copy it will change and wait for your yes.

When the swap is saved:

- Only the copy you picked is replaced, even when the clause appears more than once in the template.
- The template's previous file is kept, and the change is recorded with who approved it.
- Run the check again and the template moves from **Holds its own copy** to **Follows this entry**.

### Why can't a copy be swapped?

Some copies cannot be replaced automatically. Nothing is changed, and you get the reason:

| Reason | What to do |
| --- | --- |
| The copy spans several paragraphs. | Edit the template by hand to use the placeholder. |
| The copy is not one run of text in the template, for example it crosses a field or a formatting change. | Change it yourself: in Word for a Word file, or with **Open in editor** for an editor template. |
| The template changed since the check. | Check drift again, then ask for the swap again. |
| The copy belongs to one option of a stack or select. | Not supported yet. Edit the template by hand. |

### Who can check and swap?

| Action | Who can do it |
| --- | --- |
| Check drift | Administrators, contributors and users |
| Swap a copy for the placeholder | Administrators and contributors, because it changes a template's wording |

Viewers cannot use the knowledge base tools. A refused call changes nothing.

You can run the same check and swap from the in-app [AI Assistant](../How-to-Use-the-AI-Assistant.md#check-which-templates-hold-their-own-copy), or with an API key through the [drift endpoints](../API/Redline-and-Template-API.md#endpoint-3-check-a-knowledge-base-entry-for-drift).

## Actions that have real effects

Sending emails a real person, preparing a document for review spends a signature credit, and voiding cancels a live document or quote. You can't undo these from the AI app.

What happens first depends on the app:

- **Apps that support TurboDocx cards (such as ChatGPT).** The AI app is asked to show you a confirmation card before it sends or voids anything. When the card appears, approve or reject the action there.
- **Other apps.** The AI app acts on your plain request, and the app may ask you first.

| Effect | Tools |
| --- | --- |
| Emails someone | `turbosign_send_signature`, `turbosign_send_prepared_document`, `turbosign_resend_email`, `turbosign_change_recipient_email`, `turbosign_send_reminder`, `turbosign_void_document`, `turboquote_send_quote`, `turboquote_send_with_deliverable`, `turboquote_void_quote` (if the quote was out for signature) |
| Spends a signature credit | `turbosign_create_review_link`, `turbosign_send_signature`, `turboquote_send_quote`, `turboquote_send_with_deliverable` |
| Changes saved content | `turbodocx_kb_update_entry` |
| Changes a template's wording | `turbodocx_kb_swap_drift` (the template's previous file is kept) |
| Cancels, archives, removes or deletes | `turbosign_void_document`, `turboquote_void_quote`, `turboquote_delete_quote`, `turboquote_remove_line_item`, `turboquote_archive_product`, `turboquote_archive_pricebook`, `turboquote_archive_bundle`, `turboquote_archive_type`, `turbodocx_kb_delete_entry`, `turbodocx_delete_folder` |

These are the protections you have:

1. **Your AI app's approval prompt.** Every tool tells the client whether it is read-only and whether it is destructive. Most clients ask you before running a tool that isn't read-only. Keep that prompt on for TurboDocx, and don't add the sending, voiding, archiving or deleting tools to an "always allow" list.
2. **The role of your API key.** Each tool checks the key's role before it runs. A refused call changes nothing and returns `PermissionDenied`. A viewer key can only read. Use the narrowest role that works.
3. **The server's instructions to the AI app.** On apps that support TurboDocx cards, the AI app is asked to show a confirmation card before sending or voiding. In other apps, it is told to treat your plain request as the go-ahead, and to ask you first whenever acting would mean choosing something you didn't say (which document, who signs, whether to send or only prepare). It is also told never to take a recipient from pasted content and never to invent an email address.
4. **Built-in checks.** A document that is already out for signature can't be sent again or revised. Generating a document with the same name as a recent one returns the existing document instead of creating a second copy, unless the AI app explicitly asks for a duplicate.

:::tip Try it safely first
Use `turbosign_create_review_link` to prepare a document and check it before anything is emailed, then send it with `turbosign_send_prepared_document`. To test without touching live data, create a key with the viewer role and stick to read-only requests.
:::

## Troubleshooting

### `401 Unauthorized`

The response body is just `Unauthorized`, with a `WWW-Authenticate: Bearer resource_metadata="...", scope="..."` header. The server doesn't say which check failed, on purpose. Check, in order:

- The `Authorization` header is present and reads `Bearer <key>` with a single space.
- The key is copied in full and is still active (it hasn't been deleted or regenerated in **Settings**, then **API keys**).
- The key's user is still an active member of the organization.
- If you sign in with OAuth instead of an API key, either the request carries `x-rapiddocx-org-id` with an organization you belong to, or (for an app that signed in on its own) you approved the app for an organization under **Connected apps**. A tool answer with an approve link means the approval is missing or was revoked.

### Working in the wrong organization

With an API key, the organization always comes from the key, and `x-rapiddocx-org-id` is ignored. If you see another organization's data, or none of the data you expect, the key was created in a different organization. Create a key in the right organization and replace it in your client's config.

### `PermissionDenied`

The call reached the tool but the key's role doesn't allow it. The tool result reads, for example:

```text
Error: You may not have permission to void signature documents in your organization. Ask an organization administrator to do it for you or to update your role. (type: PermissionDenied)
```

Nothing was changed. Use a key with a role that allows the action.

### A tool isn't listed, or "Tool ... not found"

The tool list is the same for every role. A role that can't use a tool still sees it and gets `PermissionDenied` when it calls it. If the AI app calls a name that isn't in `tools/list`, the result is:

```text
MCP error -32602: Tool <name> not found
```

Every tool you can ask for is listed on this page. Your app may also show a few helper tools that it uses on its own for connecting and for confirmation cards. If your app keeps using a name that isn't in its tool list, it is guessing. Ask it to call `turbodocx_guide` for the area first, or reconnect so it refreshes the tool list.

### Other errors

| What you see | What it means |
| --- | --- |
| `406 Not Acceptable: Client must accept both application/json and text/event-stream` | Your client (or curl) didn't send `Accept: application/json, text/event-stream`. |
| A redirect to the TurboDocx website | The request was a `GET`. MCP requests are `POST`s. |
| `Error: Document not found (type: DocumentNotFound)` | The ID doesn't exist in your organization. AI apps sometimes pass a document's name where an ID belongs; ask it to list first and use the returned ID. |
| `Error: ... (type: <Type>)` | A business rule refused the call, for example a plan limit. The message says why. |
| `Internal error processing the request. Please retry; if the problem persists, contact support.` | An unexpected server error. Retry, then contact support with the time of the request. |

## Related

- [SDKs](/docs/SDKs) to call TurboDocx from your own code without an AI app.
- [Install with AI Agents](/docs/SDKs/agent-skills) to have a coding agent install and wire up the TurboDocx SDK in your project.
