---
title: Connect TurboDocx to ChatGPT
sidebar_label: ChatGPT
sidebar_position: 1.2
description: Add TurboDocx to ChatGPT as a custom MCP server, sign in with your TurboDocx account, then generate documents from Word and Google Docs templates, send them for e-signature and build quotes from ChatGPT.
keywords:
  - turbodocx chatgpt
  - chatgpt connector
  - chatgpt mcp
  - chatgpt custom mcp server
  - chatgpt plugins
  - chatgpt e-signature
  - chatgpt document generation
  - chatgpt quotes
  - turbosign chatgpt
  - turboquote chatgpt
---

# Connect TurboDocx to ChatGPT

Add TurboDocx to ChatGPT as a custom MCP server, and ChatGPT can fill your organization's templates, send documents for e-signature with TurboSign and build quotes with TurboQuote. ChatGPT connects by signing in with your TurboDocx account, so there is no API key to copy.

## What do I need?

- A TurboDocx account in the organization ChatGPT should work in.
- A ChatGPT account that can add a custom MCP server.
- The TurboDocx MCP server URL: `https://mcp.turbodocx.com/mcp`

## How do I add TurboDocx to ChatGPT?

1. In ChatGPT's left sidebar, click **Plugins**.
2. At the top right of the Plugins page, click **Add**.

   ![The Plugins page in ChatGPT with the Add button highlighted](/img/mcp_connectors/chatgpt_04_plugins_add.png)

3. Click **Add custom MCP server**.

   ![The Add menu with Add custom MCP server highlighted](/img/mcp_connectors/chatgpt_05_add_menu_custom_mcp.png)

4. In **Name**, type `TurboDocx`.

   ![The Name field in the Add custom MCP server dialog, filled in with TurboDocx](/img/mcp_connectors/chatgpt_06_name.png)

5. Under **Connection**, leave **Server URL** selected and paste `https://mcp.turbodocx.com/mcp`.

   ![The Server URL field filled in with the TurboDocx MCP server URL](/img/mcp_connectors/chatgpt_07_server_url.png)

6. Leave **Authentication** on **OAuth**.

   ![The Authentication list set to OAuth](/img/mcp_connectors/chatgpt_08_authentication_oauth.png)

7. Read the notice, then tick **I understand and want to continue**.

   ![The I understand and want to continue checkbox](/img/mcp_connectors/chatgpt_09_understand_checkbox.png)

8. Click **Create as a plugin**, then sign in to TurboDocx with your account.

   ![The Create as a plugin button at the bottom of the dialog](/img/mcp_connectors/chatgpt_10_create_as_plugin.png)

On a ChatGPT Business or Enterprise plan, a workspace admin can publish the plugin so everyone in the workspace can use it.

## How do I approve ChatGPT for my organization?

The first time you ask ChatGPT to use TurboDocx, it answers with a link to approve the app instead of acting.

1. Open the link.
2. Check that the page names **ChatGPT** and the address it signs in from, for example **chatgpt.com**. If either looks wrong, click **Cancel**.
3. Under **Organization**, pick the organization ChatGPT should work in.
4. Click **Approve**, then go back to ChatGPT and ask again.

To disconnect ChatGPT later, open your profile menu in TurboDocx, click **Connected apps** and click **Revoke**. See [How do I see which apps are connected?](./Claude-MCP.md#how-do-i-see-which-apps-are-connected-or-disconnect-one)

## What can I ask ChatGPT to do?

- "Draft an NDA for Acme Corp from our NDA template and show me the values before you generate it."
- "Send the Acme Corp services agreement to jane@example.com for signature."
- "Build a quote for Acme Corp with 50 seats of our Pro plan from our standard price book."
- "Which contracts we sent last week are still waiting on a signature?"

ChatGPT sends, voids or spends credits only when you ask in plain words, so say exactly what to send and to whom. For the full list of tools, see [What your AI app can do](./MCP-Server.md#what-your-ai-app-can-do).

## Related

- [Connect TurboDocx to any AI app with MCP](./MCP-Server.md)
- [Connect TurboDocx to Claude](./Claude-MCP.md)
- [Connect TurboDocx to Microsoft Copilot](./Microsoft-Copilot-MCP.md)
