---
title: Connect TurboDocx to an n8n AI Agent with MCP
sidebar_label: n8n
sidebar_position: 1.7
description: Give an n8n AI Agent the TurboDocx MCP tools with n8n's built-in MCP Client Tool node, so your workflows can generate documents, send them for e-signature and build quotes.
keywords:
  - turbodocx n8n
  - n8n mcp
  - n8n mcp client tool
  - n8n ai agent
  - n8n document generation
  - n8n e-signature
  - n8n quotes automation
---

# Connect TurboDocx to an n8n AI Agent with MCP

n8n's built-in **MCP Client Tool** node lets an n8n **AI Agent** use TurboDocx: fill templates, send documents for e-signature and build quotes inside a workflow. You don't need the TurboDocx community node for this. For fixed, step-by-step workflows without an agent, the [TurboDocx n8n community node](https://www.npmjs.com/package/@turbodocx/n8n-nodes-turbodocx) is the better fit.

## What do I need?

- A TurboDocx API key. Follow [How to get your credentials](../SDKs/index.md#how-to-get-your-credentials) to create one in **Settings** under **Developers** > **API keys**. Only administrators can create API keys.
- An n8n workflow with an **AI Agent** node.

## How do I add TurboDocx to an n8n AI Agent?

1. In your workflow, open the **AI Agent** node and add a tool.
2. Choose **MCP Client Tool**.
3. Set the endpoint to `https://mcp.turbodocx.com/mcp`. If the node asks for a transport, choose **HTTP Streamable**.
4. Under **Authentication**, choose **Bearer Auth**.
5. Create a new credential and paste your API key as the bearer token. Paste the key only, without the word `Bearer`: n8n adds it for you.
6. Under **Tools to Include**, choose **All**, or pick only the tools your agent needs.
7. Save the node and run the workflow. Ask the agent something like "List my TurboDocx templates" to check that it works.

To call one TurboDocx tool directly in a workflow step without an agent, use n8n's **MCP Client** node with the same endpoint and bearer credential, then select the tool.

:::tip
An agent can send emails, documents and quotes through these tools. Use **Tools to Include** to give it only the tools it needs. For example, leave out the send and void tools if the agent should only draft.
:::

## Related

- [Connect TurboDocx to any AI app with MCP](./MCP-Server.md)
- [What your AI app can do](./MCP-Server.md#what-your-ai-app-can-do)
- [TurboDocx SDKs](../SDKs/index.md)
