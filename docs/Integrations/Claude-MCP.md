---
title: Connect TurboDocx to Claude and n8n with MCP
sidebar_label: MCP server (Claude, n8n)
description: Connect TurboDocx to Claude.ai, ChatGPT, Claude Code and n8n AI agents through the TurboDocx MCP server, by signing in with your TurboDocx account or with an API key, then draft documents, send for signature and build quotes.
keywords:
  - turbodocx mcp
  - turbodocx mcp server
  - claude connector
  - claude custom connector
  - mcp oauth
  - turbodocx connected apps
  - chatgpt connector
  - claude code mcp
  - model context protocol
  - turbodocx claude
  - turbosign claude
  - turboquote claude
  - n8n mcp client
  - n8n ai agent turbodocx
---

# Connect TurboDocx to Claude and n8n with MCP

The TurboDocx MCP server lets an AI assistant work with your TurboDocx organization. Once connected, you can ask it to draft documents from your templates, send documents for signature with TurboSign, and build quotes with TurboQuote.

This page covers Claude.ai (web and desktop), ChatGPT, Claude Code and n8n.

There are two ways to connect:

- **Sign in with your TurboDocx account.** The assistant acts as you, in the organization you approve, and everything it does is marked "via Claude" (or the app's name) in TurboDocx. No API key to copy or keep safe. See [How do I connect by signing in instead of using an API key?](#how-do-i-connect-by-signing-in-instead-of-using-an-api-key)
- **An API key.** The client sends your key in an `Authorization` header with the value `Bearer YOUR_API_KEY`. Use this for Claude Code, n8n and other clients that cannot sign in.

## What do I need before I start?

- **The MCP server URL:** `https://mcp.turbodocx.com/mcp` (streamable HTTP).
- **To sign in:** a TurboDocx account in the organization the assistant should work in. Nothing else.
- **For an API key instead:** a TurboDocx API key. Follow [How to get your credentials](../SDKs/index.md#how-to-get-your-credentials) to create one in **Settings** under **Developers** > **API keys**. Only administrators can create API keys; if you are not an administrator, ask one in your organization to create a key for you.
- **For Claude.ai:** a Claude plan that allows custom connectors.

## How do I connect TurboDocx to Claude.ai with an API key?

These steps work in Claude on the web and in the Claude desktop app. To sign in with your TurboDocx account instead, see [How do I connect by signing in instead of using an API key?](#how-do-i-connect-by-signing-in-instead-of-using-an-api-key)

1. In Claude's left sidebar, click **Plugins**.

   ![The Plugins item in Claude's left sidebar](/img/mcp_connectors/claude_00_navigation.png)

2. At the top right of the Plugins page, click **Add**.

   ![The Add button on the Plugins page](/img/mcp_connectors/claude_01_plugins_add.png)

3. Click **Add custom connector**.

   ![The Add menu with Add custom connector highlighted](/img/mcp_connectors/claude_02_add_menu_custom_connector.png)

4. In **Server URL**, type `https://mcp.turbodocx.com/mcp`.

   ![The Server URL field in the Add custom connector dialog](/img/mcp_connectors/claude_04_url_field.png)

5. Click **Continue**.

   ![The Server URL filled in, with the Continue button highlighted](/img/mcp_connectors/claude_05_filled_continue.png)

6. In **Name**, replace the name Claude filled in with `TurboDocx`.

   ![The Name field in the Add custom connector dialog](/img/mcp_connectors/claude_03_name_field.png)

7. Open **Sign-in method** and select **API key**.

   Claude detects that TurboDocx also offers sign-in, so it picks **OAuth** first and may then show "This server uses OAuth, so it may not accept an API key." That is expected: TurboDocx accepts both.

   ![The Sign-in method list with API key highlighted](/img/mcp_connectors/claude_apikey_01_sign_in_method.png)

8. In **API key**, paste your TurboDocx API key. Paste only the key: Claude adds `Bearer` for you.

   ![The API key field filled in](/img/mcp_connectors/claude_apikey_02_api_key_field.png)

9. Leave **Send as** on **Authorization: Bearer**.

   ![The Send as list with Authorization: Bearer selected](/img/mcp_connectors/claude_apikey_03_send_as.png)

10. Click **Add**. Because of the notice in step 7, Claude may label the button **Add anyway**.

    ![The Add anyway button at the bottom of the Add custom connector dialog](/img/mcp_connectors/claude_08_add_button.png)

TurboDocx now appears in your plugins list. Start a new chat and ask Claude something like "What TurboDocx templates do I have?" to check that it works.

:::note
Claude stores your API key securely and does not show it again. To change the key later, remove the connector and add it again with the new key.
:::

## How do I connect by signing in instead of using an API key?

Signing in connects the assistant as you. It can do what you can do in the organization you pick, and nothing in any other organization. These steps use Claude.ai; other apps that support sign-in for MCP servers work the same way.

1. In Claude, add a custom connector as in steps 1 to 6 above: Server URL `https://mcp.turbodocx.com/mcp`, name `TurboDocx`.
2. Leave **Sign-in method** on **OAuth** (Claude marks it **Detected**) and **OAuth client** on **Automatic registration (DCR)**. Do not add an API key or an extra header.

   ![Sign-in method set to OAuth, marked Detected, in the Add custom connector dialog](/img/mcp_connectors/claude_oauth_01_sign_in_option.png)

3. Click **Add**. Claude opens the TurboDocx sign-in page. Sign in with your TurboDocx account as you normally do.

   ![The Sign in to TurboDocx page with the Continue button highlighted](/img/mcp_connectors/claude_oauth_03_sign_in_page.png)

   If you close that page before signing in, the connector shows **Not connected**. Click **Connect** to open it again.

   ![The TurboDocx connector marked Not connected, with the Connect button highlighted](/img/mcp_connectors/claude_oauth_02_connect.png)

4. Start a chat and ask something like "What TurboDocx templates do I have?". The first time, TurboDocx answers with a link to approve the app instead of acting. Open the link.

   ![Claude's reply with the link to approve the app](/img/mcp_connectors/claude_oauth_04_approve_link.png)
5. On the approve page, check two things before you continue:
   - **The app's name**, for example "Allow Claude to act as you?".
   - **Where it signs in from**, shown in bold, for example **claude.ai**.

   If either is not what you expect, or you did not just start this from that app, click **Cancel**.

   ![The approve page asking Allow Claude to act as you, with the organization picker and the Approve and Cancel buttons](/img/mcp_connectors/oauth_approve_page.png)

6. Under **Organization**, pick the organization the assistant should work in, then click **Approve**.
7. Go back to Claude and ask again. The assistant now works as you in that organization.

:::tip
Approve another organization later the same way. The assistant works in the organization you approved most recently.
:::

### How do I see which apps are connected, or disconnect one?

Open your profile menu and click **Connected apps**. The page lists every app you approved, the organization it works in, and when it was last used. Click **Revoke** to disconnect an app: its next request gets the approve link again instead of your data.

![The Connected apps page listing Claude in Acme Example, with the Revoke button highlighted](/img/mcp_connectors/connected_apps.png)

Apps that use an API key do not appear on this page. To stop one of those, revoke the key in **Settings** under **Developers** > **API keys**.

### How do I tell what an assistant did?

Everything an assistant does carries a small label next to who did it: **via Claude** (or the app's name) for an app you signed in to, **via MCP** for an app using an API key, **via API** for your own API calls, and **via Assistant** for the assistant inside TurboDocx. Look for it in a document's preview, a template's version history, a quote's edit history and a signature request's audit trail. Work you do yourself in TurboDocx has no label.

## How do I add TurboDocx for my whole Claude organization?

This is for owners and admins of Claude Team and Enterprise. You add TurboDocx once, and each member signs in with their own TurboDocx account.

1. As a Claude Owner, open **Organization settings** > **Connectors** in Claude's admin settings.
2. Add TurboDocx. If it is listed in Claude's connector directory, add it from there. Otherwise, add a custom connector with the server URL `https://mcp.turbodocx.com/mcp`, keep **Sign-in method** on **OAuth**, and click **Add**. It then appears in your members' list of connectors.
3. Ask each member to open the TurboDocx connector in their own connectors list, click **Connect**, and sign in with their own TurboDocx account.

Claude acts with that person's TurboDocx permissions, in their TurboDocx organization. Nobody shares an API key.

**Does a TurboDocx administrator need to approve it?** No. Each member approves it for themselves. The first time they use it, Claude replies with a link to app.turbodocx.com, where they pick their organization and click **Approve**.

![The approve page asking Allow Claude to act as you, with the organization picker and the Approve and Cancel buttons](/img/mcp_connectors/oauth_approve_page.png)

**How do I remove access?** An Owner removes the TurboDocx connector in **Organization settings** > **Connectors**, which removes it for everyone in the Claude organization. A member can also disconnect their own access in TurboDocx under [Connected apps](#how-do-i-see-which-apps-are-connected-or-disconnect-one).

## How do I connect TurboDocx to Claude Code?

1. In your terminal, run this command, replacing `YOUR_API_KEY` with your API key:

   ```bash
   claude mcp add --transport http turbodocx https://mcp.turbodocx.com/mcp --header "Authorization: Bearer YOUR_API_KEY"
   ```

2. Start Claude Code and type `/mcp` to check that the `turbodocx` server shows as connected.

By default the server is added for the current project on your machine only. To use it in every project, add `--scope user` to the command. Do not use `--scope project` with this command: it writes the server, including your API key, to a `.mcp.json` file that teams usually commit to source control.

### How do I share the connection with my team without sharing the key?

This is for Claude Code with API keys. For Claude Team and Enterprise, see [How do I add TurboDocx for my whole Claude organization?](#how-do-i-add-turbodocx-for-my-whole-claude-organization)

Add the server to the project's `.mcp.json` file and read the key from an environment variable, so the file holds no secret:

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

Each person sets `TURBODOCX_API_KEY` to their own API key before starting Claude Code, for example:

```bash
export TURBODOCX_API_KEY=YOUR_API_KEY
```

Claude Code fills in `${TURBODOCX_API_KEY}` when it connects. If the variable is not set, the server rejects the connection and `/mcp` shows it as failed.

## How do I connect TurboDocx to an n8n AI agent?

n8n's built-in **MCP Client Tool** node lets an n8n **AI Agent** use TurboDocx. You don't need the TurboDocx community node for this.

1. In your workflow, open the **AI Agent** node and add a tool.
2. Choose **MCP Client Tool**.
3. Set the endpoint to `https://mcp.turbodocx.com/mcp`. If the node asks for a transport, choose **HTTP Streamable**.
4. Under **Authentication**, choose **Bearer Auth**.
5. Create a new credential and paste your API key as the bearer token. Paste the key only, without the word `Bearer`: n8n adds it for you.
6. Under **Tools to Include**, choose **All**, or pick only the tools your agent needs.
7. Save the node and run the workflow. Ask the agent something like "List my TurboDocx templates" to check that it works.

To call one TurboDocx tool directly in a workflow step without an agent, use n8n's **MCP Client** node with the same endpoint and bearer credential, then select the tool.

:::tip
An agent can send emails, documents and quotes through these tools. Use **Tools to Include** to give it only the tools it needs, for example leave out the send and void tools if the agent should only draft.
:::

## Can I connect TurboDocx to ChatGPT?

Yes, by signing in. Add TurboDocx as a connector in ChatGPT with the MCP server URL `https://mcp.turbodocx.com/mcp`, sign in with your TurboDocx account, then approve the app and pick your organization as in [How do I connect by signing in instead of using an API key?](#how-do-i-connect-by-signing-in-instead-of-using-an-api-key). The approve page names ChatGPT and the address it signs in from, for example **chatgpt.com**.

## What can an assistant do with TurboDocx?

Once connected, Claude or your n8n agent can:

- Draft documents from your organization's templates.
- Send documents for signature with TurboSign.
- Build quotes with TurboQuote.
- Read your templates and fill in their variables.

The assistant sends, voids or spends only when you ask for it in plain words. There is no approval card to confirm these actions, so say exactly what to send and to whom.

Example prompts:

- "Draft a statement of work for ACME Corp from my SOW template and show me the variables before you generate it."
- "Send the ACME Corp services agreement to jane@example.com for signature."
- "Build a quote for ACME Corp with 10 licenses of our Standard package and show it to me before you send anything."

## How do download links from the assistant work?

When the assistant gives you a file (a signed PDF, a generated document or a quote PDF), it returns a TurboDocx link in `download_url` instead of a direct storage link:

- **The link is a TurboDocx address** that looks like `https://api.turbodocx.com/turbosign/download/<id>`. It never exposes where the file is stored.
- **It works for 24 hours.** The result's `expires_in_seconds` is `86400`. Ask the assistant for a fresh link after that.
- **Anyone with the link can download the file until it expires,** so share it only as widely as you would share the document itself.
- **Voiding or deleting the document stops its link right away.**
- **In the TurboDocx app's assistant,** the preview and quote panes download the file themselves, so the result carries `download_url_omitted: true` and no link.

:::note If you upgraded from an earlier version
Links you saved from an earlier version of the connector are direct storage links with a shorter life. Ask the assistant for a new link instead of reusing them. The `list_templates` tool also returns fewer fields for each template now (the id, name, description and file type instead of the whole stored record), so read those four fields in any prompt or workflow that depended on the others.
:::

## How do I keep my connection safe?

- Approve an app only right after you added it yourself, and only when the approve page names that app and the address you expect.
- Review **Connected apps** now and then, and revoke anything you no longer use.
- Changing your password ends every app's sign-in. Sign in again from the app to keep using it.

### How do I keep my API key safe?

- Treat your API key like a password. Do not paste it into chats, shared documents or source control.
- Anyone who can use the connector acts as the user who owns the key, with that user's access to templates, documents and signatures.
- If a key leaks, revoke it right away in **Settings** under **Developers** > **API keys**, then create a new key and update your connector.
