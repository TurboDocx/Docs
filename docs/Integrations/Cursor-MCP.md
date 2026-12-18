---
title: Connect TurboDocx to Cursor
sidebar_label: Cursor
sidebar_position: 1.5
description: Add the TurboDocx MCP server to Cursor with an API key, then generate Word, Google Docs and PowerPoint documents, send them for e-signature and build quotes from Cursor's agent.
keywords:
  - turbodocx cursor
  - cursor mcp
  - cursor mcp.json
  - cursor mcp server
  - cursor document generation
  - cursor e-signature api
  - turbosign cursor
---

# Connect TurboDocx to Cursor

Add the TurboDocx MCP server to Cursor and its agent can fill your organization's templates, send documents for e-signature and build quotes while you work. Cursor connects with a TurboDocx API key.

## What do I need?

- A TurboDocx API key. Follow [How to get your credentials](../SDKs/index.md#how-to-get-your-credentials) to create one in **Settings** under **Developers** > **API keys**. Only administrators can create API keys.
- Cursor with MCP support.

:::tip Copy the steps from TurboDocx
In TurboDocx, click **Use in your AI tools** at the top right of the Assistant home and pick **Cursor**. An administrator can create a key right in the panel, and the config below comes filled in.

![The Use in your AI tools panel with the Cursor tab selected](/img/ai_tools_panel/09_cursor.png)
:::

## How do I add TurboDocx to Cursor?

1. Set your key as an environment variable, so it stays out of the config file:

   ```bash
   export TURBODOCX_API_KEY="YOUR_API_KEY"
   ```

2. Open `~/.cursor/mcp.json` in your home folder and add the `turbodocx` server:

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

3. Restart Cursor, open **Cursor Settings**, then **MCP**, and check that **turbodocx** is on.
4. Ask the agent "List my TurboDocx templates" to check that it works.

:::caution
Use the `mcp.json` in your home folder, not a project's `.cursor/mcp.json`. Project folders are often committed to source control, and anyone with the key acts as its owner.
:::

## What can I ask Cursor to do?

- "List my TurboDocx templates and show the variables in the NDA template."
- "Generate a statement of work for Acme Corp from our SOW template."
- "Show me how to call the TurboSign API from this project to send a document for signature."

For the full list of tools, see [What your AI app can do](./MCP-Server.md#what-your-ai-app-can-do). To build TurboDocx into your own code instead, see the [TurboDocx SDKs](../SDKs/index.md).

## Related

- [Connect TurboDocx to any AI app with MCP](./MCP-Server.md)
- [Connect TurboDocx to VS Code](./VS-Code-MCP.md)
- [Connect TurboDocx to Claude Code](./Claude-MCP.md#how-do-i-connect-turbodocx-to-claude-code)
