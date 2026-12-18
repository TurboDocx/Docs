---
title: Connect TurboDocx to VS Code and GitHub Copilot
sidebar_label: VS Code (GitHub Copilot)
sidebar_position: 1.6
description: Add the TurboDocx MCP server to VS Code so GitHub Copilot agent mode can generate documents from templates, send them for e-signature and build quotes. The API key stays in VS Code's secret storage.
keywords:
  - turbodocx vs code
  - vs code mcp
  - github copilot mcp
  - copilot agent mode mcp
  - .vscode/mcp.json
  - vs code document generation
  - turbosign github copilot
---

# Connect TurboDocx to VS Code and GitHub Copilot

Add the TurboDocx MCP server to VS Code and GitHub Copilot's agent mode can fill your organization's templates, send documents for e-signature and build quotes. VS Code asks for your API key once and keeps it in its secret storage, not in the file.

## What do I need?

- A TurboDocx API key. Follow [How to get your credentials](../SDKs/index.md#how-to-get-your-credentials) to create one in **Settings** under **Developers** > **API keys**. Only administrators can create API keys.
- VS Code with GitHub Copilot.

:::tip Copy the steps from TurboDocx
In TurboDocx, click **Use in your AI tools** at the top right of the Assistant home and pick **VS Code (GitHub Copilot)**. The panel shows this config ready to copy.

![The Use in your AI tools panel with the VS Code (GitHub Copilot) tab selected](/img/ai_tools_panel/10_vscode.png)
:::

## How do I add TurboDocx to VS Code?

1. Add this to `.vscode/mcp.json` in your project:

   ```json
   {
     "inputs": [
       {
         "type": "promptString",
         "id": "turbodocx-key",
         "description": "TurboDocx API key",
         "password": true
       }
     ],
     "servers": {
       "turbodocx": {
         "type": "http",
         "url": "https://mcp.turbodocx.com/mcp",
         "headers": {
           "Authorization": "Bearer ${input:turbodocx-key}"
         }
       }
     }
   }
   ```

2. Start the **turbodocx** server. When VS Code asks for the key, paste your API key.
3. In Copilot Chat, switch to **Agent** mode and ask "List my TurboDocx templates" to check that it works.

The file holds no secret, so you can commit it and each teammate enters their own key.

## What can I ask Copilot to do?

- "List my TurboDocx templates and show the variables in the proposal template."
- "Generate a proposal for Acme Corp from our proposal template."
- "Which signature requests are still waiting on someone?"

For the full list of tools, see [What your AI app can do](./MCP-Server.md#what-your-ai-app-can-do).

## Related

- [Connect TurboDocx to any AI app with MCP](./MCP-Server.md)
- [Connect TurboDocx to Cursor](./Cursor-MCP.md)
- [Connect TurboDocx to Microsoft Copilot](./Microsoft-Copilot-MCP.md)
