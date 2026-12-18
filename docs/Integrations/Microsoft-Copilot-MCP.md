---
title: Connect TurboDocx to Microsoft Copilot
sidebar_label: Microsoft Copilot
sidebar_position: 1.3
description: Add TurboDocx to a Microsoft Copilot Studio agent as an MCP tool, then generate documents, send them for e-signature and build quotes from Microsoft 365 Copilot and Teams.
keywords:
  - turbodocx copilot
  - copilot studio mcp
  - microsoft copilot mcp
  - microsoft 365 copilot connector
  - copilot studio e-signature
  - copilot document generation
  - teams document automation
  - turbosign copilot
---

# Connect TurboDocx to Microsoft Copilot

Add TurboDocx as a Model Context Protocol (MCP) tool in a Copilot Studio agent, then publish the agent to Microsoft 365 Copilot and Teams. Everyone the agent is shared with can then fill your templates, send documents for e-signature and build quotes from Copilot.

## What do I need?

- A Copilot Studio license and an agent you can edit.
- A TurboDocx account in the organization the agent should work in.
- To use an API key instead of signing in: a TurboDocx API key. See [How to get your credentials](../SDKs/index.md#how-to-get-your-credentials).

:::tip Copy the steps from TurboDocx
In TurboDocx, click **Use in your AI tools** at the top right of the Assistant home and pick **Microsoft Copilot**. The panel shows these steps with every value ready to copy.

![The Use in your AI tools panel with the Microsoft Copilot tab selected](/img/ai_tools_panel/05_copilot_signin.png)
:::

## How do I add TurboDocx to a Copilot Studio agent?

1. In Copilot Studio, open your agent, then **Tools**.
2. Click **Add a tool**, then **New tool**, and choose **Model Context Protocol**.
3. In **Server name**, type `TurboDocx`.
4. In **Server description**, paste this, so Copilot knows when to use it:

   ```text
   Fill TurboDocx templates, send documents for signature, check signing status and build quotes.
   ```

5. In **Server URL**, paste `https://mcp.turbodocx.com/mcp`.
6. Choose how the agent connects:
   - **Sign in (recommended):** under **Authentication**, choose **OAuth 2.0**, then **Dynamic discovery**, and click **Create**. Click **Create a new connection**, sign in to TurboDocx and approve it for your organization. Then click **Add to agent**.
   - **API key:** under **Authentication**, choose **API key**, type **Header**, with the header name `Authorization`. When you create the connection, paste `Bearer YOUR_API_KEY` as the key, with your key in place of `YOUR_API_KEY`.
7. Publish the agent to Microsoft 365 Copilot and Teams.

With sign-in, the approve page names the app and the address it signs in from. Check both, pick your organization and click **Approve**. To disconnect later, open your profile menu in TurboDocx, click **Connected apps** and click **Revoke**.

:::caution
With an API key, everyone who uses the agent acts as the key's owner. Use sign-in when each person should act as themselves.
:::

## What can I ask Copilot to do?

- "Draft a statement of work for Acme Corp from our SOW template."
- "Send the Acme Corp NDA to jane@example.com for signature."
- "Which signature requests are still waiting on someone?"

For the full list of tools, see [What your AI app can do](./MCP-Server.md#what-your-ai-app-can-do).

## Related

- [Connect TurboDocx to any AI app with MCP](./MCP-Server.md)
- [Connect TurboDocx to ChatGPT](./ChatGPT-MCP.md)
- [Connect TurboDocx to Microsoft Teams](./Teams.md)
