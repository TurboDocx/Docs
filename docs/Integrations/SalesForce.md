---
title: Salesforce Integration
sidebar_position: 2
description: Connect Salesforce to TurboDocx to generate documents from your CRM data, and send them for e-signature from any record with TurboSign for Salesforce.
keywords:
  - salesforce integration
  - crm documents
  - salesforce to document
  - salesforce proposal generator
  - salesforce report maker
  - crm document automation
  - salesforce data export
  - customer data documents
  - salesforce contact documents
  - salesforce opportunity proposals
  - automated crm reporting
  - salesforce document generation
  - crm to powerpoint
  - salesforce ai documents
  - salesforce custom fields
  - salesforce connected app
  - salesforce api integration
  - crm data visualization
  - salesforce workflow automation
  - salesforce business documents
  - turbosign salesforce
  - salesforce e-signature
  - salesforce esignature app
  - send for signature salesforce
  - salesforce document signing
  - salesforce signed pdf
  - opportunity e-signature
  - salesforce lease signing
---

# Salesforce Integration

Connect Salesforce to TurboDocx to fill documents, proposals and presentations with your CRM data, and to send documents for e-signature from Salesforce records. You can use either one on its own, or both together.

<div className="dx-meta">

- **About 15 minutes** for Steps 1 to 3
- You need, for Steps 1 to 3: a TurboDocx **Pro** or **Enterprise** plan, and the **Administrator** role in TurboDocx
- System Administrator access in Salesforce, with permission to create External Client Apps

</div>

See also the [TurboSign for Salesforce overview and pricing](https://www.turbodocx.com/integrations/salesforce-esignature).

<span id="what-you-can-create"></span>

- **Generate documents from Salesforce data.** TurboDocx reads your accounts, opportunities, contacts and other records, and uses them to fill proposals, account reports, meeting summaries, sales presentations and follow-up documents.
- **Send for signature from Salesforce with TurboSign for Salesforce.** A package you install in your Salesforce org adds a **Send for Signature** button to your records. The document fills itself from the record, and the signed PDF and audit trail are saved back to it.

## Which parts of this guide you need

| If you want to… | Follow |
|---|---|
| Generate documents from Salesforce data | [Steps 1 to 3](#step-1-create-a-private-salesforce-external-client-app) to connect Salesforce to TurboDocx, then [Step 4](#step-4-generate-documents-from-salesforce-data) |
| Send documents for signature from Salesforce records | [Send for signature with TurboSign for Salesforce](#send-for-signature-with-turbosign-for-salesforce). To have the signed PDF saved back to the record, also do [Steps 1 to 3](#step-1-create-a-private-salesforce-external-client-app) and [check the connection for TurboSign](#check-the-connection-for-turbosign-for-salesforce) |
| Both | Steps 1 to 3 once. Both features use the same connection |

<span id="before-you-begin"></span>

Any Salesforce edition works for the connection and for generating documents. TurboSign for Salesforce needs an edition that runs custom Apex: see [Which Salesforce orgs can use it](#which-salesforce-orgs-can-use-it).

## Step 1: Create a Private Salesforce External Client App

An External Client App gives TurboDocx secure access to your Salesforce data. Older Salesforce guides call it a "connected app".

<span id="log-in-to-salesforce"></span>
<span id="navigate-to-setup-home"></span>
<span id="go-to-app-manager"></span>

**Open App Manager in Salesforce.**

1. Go to [salesforce.com](https://salesforce.com) and log in with an administrator account.

   ![The Salesforce login page with the username and password form highlighted](/img/salesforce-integration/Login_Window.png)

2. In the top right corner, click the gear icon, then click **Setup**.

   ![The Salesforce gear icon and the Setup item in its menu, both highlighted](/img/salesforce-integration/Setup_Icon_and_Menu.png)

   The Setup Home page opens.

   ![The Salesforce Setup Home page with its menu on the left](/img/salesforce-integration/Setup_Home_Page.png)

3. In the left menu, scroll down and go to **Platform Tools > Apps > App Manager**.

   ![The Setup menu with App Manager highlighted under Platform Tools and Apps](/img/salesforce-integration/Navigation_to_App_Manager.png)

<span id="create-a-new-external-client-app"></span>
<span id="configure-basic-information"></span>

**Create the app.**

1. Click **New App**, then choose **New External Client App** (not "New Lightning App").

   ![The App Manager page with New External Client App highlighted in the New App menu](/img/salesforce-integration/New_External_Client_App_Button.png)

2. In the Basic Information section, fill in these fields:
   - **External Client App Name**: a name you will recognize later, such as "TurboDocx Integration App"
   - **API Name**: fills in from the app name. You can change it
   - **Contact Email**: a contact address at your company
   - **Distribution State**: **Local**

   ![The Basic Information section with the app name, API name, contact email and distribution state filled in](/img/salesforce-integration/Basic_Information.png)

<span id="configure-api-settings"></span>

**Set up OAuth in the API Settings section.**

1. Tick **Enable OAuth Settings**.
2. In **Callback URL**, enter `https://api.turbodocx.com/oauth/salesforce/callback`. Salesforce only accepts callback URLs that start with `https://`.

   ![The API settings with Enable OAuth ticked and the TurboDocx callback URL filled in](/img/salesforce-integration/OAuth_Enabled.png)

3. Move these scopes to **Selected OAuth Scopes**:
   - `Access unique user identifiers (openid)`
   - `Manage user data via APIs (api)`
   - `Manage user data via Web browsers (web)`
   - `Perform requests at any time (refresh_token, offline access)`

   ![The OAuth Scopes lists with the four scopes in the Selected OAuth Scopes column](/img/salesforce-integration/OAuth_Scopes_Selected.png)

4. Under **Flow Enablement**, tick only **Enable Authorization Code and Credentials Flow**.

   ![The Flow Enablement section with only Enable Authorization Code and Credentials Flow ticked](/img/salesforce-integration/Flow_Enablement_settings.png)

5. Under **Security**, tick **Issue JSON Web Token (JWT)-based access tokens for named users**. Leave the other checkboxes you can change unticked.

   ![The Security section with the JWT-based access tokens checkbox ticked and highlighted](/img/salesforce-integration/Security_Section.png)

   New External Client Apps also have these options switched on and greyed out. Leave them as they are, TurboDocx works with all of them:
   - **Require PKCE for Supported Authorization Flows**
   - **Enable Refresh Token Rotation**
   - **Limit Idle Refresh Token TTL to 30 Days**

6. Click **Create**.

   ![The bottom of the form with the Create button highlighted](/img/salesforce-integration/create_app.png)

:::note
Changes to an External Client App, such as the callback URL or its policies, can take several minutes (up to about 10) to apply. Until then, signing in to a sandbox or scratch org through `test.salesforce.com` may return `redirect_uri_mismatch`. If it does, wait a few minutes, or sign in through your org's My Domain login URL.
:::

## Step 2: Configure External Client App Policies and Retrieve Credentials

<span id="access-app-details-page"></span>

Salesforce opens the app's detail page when you create it. If it doesn't, go to **Platform Tools > Apps > External Client App > External Client App Manager** and click the name of your app.

![The External Client App Manager list with the TurboDocx app name marked by an arrow](/img/salesforce-integration/Connected_app_details_page.png)

<span id="edit-policies"></span>

**Change the app's policies.**

1. Find the **Policies** section and click **Edit**.

   ![The app's detail page with the Policies tab and the Edit button highlighted](/img/salesforce-integration/policies_section.png)

2. Under the OAuth policies, choose these settings:
   - **Permitted Users**: **All users can self-authorize**
   - **Named User JWT-Based Access Token Settings**: **Set app-specific token timeout**, then **30 Minutes**
   - **Refresh Token Policy**: leave **Expire refresh token if not used for specific time** selected, with the 30-day limit Salesforce sets
   - **IP Relaxation**: exactly **Relax IP restrictions**, not the similar **Relax IP restrictions for activated devices**

   ![The OAuth policies with Permitted Users, token timeout, refresh token policy and IP Relaxation numbered 1 to 4](/img/salesforce-integration/OAuth_policies.png)

3. Click **Save**.

   ![The bottom of the policies form with the Save button highlighted](/img/salesforce-integration/Save_policies.png)

:::note The 30-day refresh token limit
New External Client Apps no longer offer **Refresh token is valid until revoked**. A refresh token expires if it isn't used for 30 days. You don't need to do anything about this: TurboDocx keeps the connection active automatically.

If the connection ever stops working, for example because a Salesforce admin revokes it, see ["Reconnect Salesforce" message in TurboDocx](#reconnect-salesforce-message-in-turbodocx).
:::

<span id="retrieve-consumer-key-and-secret"></span>

**Copy the Consumer Key and Consumer Secret.**

1. On the same page, open the **Settings** section. You don't need to edit anything there.

   ![The app's detail page with the Settings tab highlighted](/img/salesforce-integration/connected_app_settings_section.png)

2. Under **OAuth Settings**, click **Consumer Key and Secret**. Salesforce opens a new browser tab.

   ![The OAuth Settings section with the Consumer Key and Secret button highlighted](/img/salesforce-integration/Consumer_key_and_secret_button.png)

3. Type the verification code Salesforce sends to your registered email.

   ![The Salesforce Verify Your Identity page with the verification code box highlighted](/img/salesforce-integration/Identity_Verification_page.png)

4. Copy both the **Consumer Key** and the **Consumer Secret**. You paste them into TurboDocx in the next step.

   ![The Consumer Details page with the Consumer Key and Consumer Secret labels highlighted](/img/salesforce-integration/Consumer_key_and_secret_page.png)

:::warning
Keep the key and secret private: they give access to the Salesforce data you approved. If they are ever shared by accident, generate new ones here.
:::

## Step 3: Connect Salesforce in TurboDocx {#step-3-configuring-turbodocx}

<span id="navigate-to-turbodocx-settings"></span>

**Open the Salesforce settings.**

1. Click your **account avatar** at the bottom of the left menu.

   ![The TurboDocx left menu with the account avatar highlighted at the bottom](/img/salesforce-integration/Turbodocx_dashboard.png)

2. Click **Settings**.

   ![The account menu with the Settings item highlighted](/img/salesforce-integration/turbodocx_settings_page.png)

3. In the menu on the left of the Settings page, click **Features and integrations**.

   ![The Settings menu with Features and integrations highlighted](/img/salesforce-integration/features_and_integrations.png)

4. Find the **Salesforce** card.

   ![The Features and integrations page with the Salesforce card highlighted](/img/salesforce-integration/Salesforce_integration_page.png)

5. Click **Configure SalesForce**.

   ![The Salesforce card with the Configure SalesForce button highlighted](/img/salesforce-integration/configure_salesforce_button.png)

<span id="configure-salesforce-integration"></span>

**Enter your credentials.** This is also where you connect a sandbox.

1. In **Environment**, keep **Production**. To connect a Salesforce sandbox, choose **Sandbox**, so the connection signs in at `test.salesforce.com`.

   ![The Salesforce Configuration window with Environment set to Production and empty key and secret fields](/img/salesforce-integration/configuration_modal.png)

2. Paste the Consumer Key into **Consumer Key (Client ID)**.
3. Paste the Consumer Secret into **Consumer Secret (Client Secret)**.

   ![The Salesforce Configuration window with the key and secret fields filled in and highlighted](/img/salesforce-integration/key_and_secret_entered.png)

4. Click **Save Configuration**.

   ![The Salesforce Configuration window with the Save Configuration button highlighted](/img/salesforce-integration/Save_config_button.png)

:::note
If your sandbox uses a My Domain login, click **Use Custom Domain** on the Salesforce login page and enter it. TurboSign for Salesforce can save signed files back to a sandbox too.
:::

<span id="establish-the-oauth-flow-for-salesforce"></span>
<span id="sync-your-salesforce-data"></span>

**Sign in and load your fields.**

1. In the same window, click **Connect to Salesforce**.

   ![The Salesforce Configuration window with the Connect to Salesforce button highlighted](/img/salesforce-integration/connect_to_salesforce_button.png)

2. Log in to Salesforce in the window that opens, and confirm the connection.
3. Back in TurboDocx, click **Refresh Fields**. The button appears once you are connected. It loads your Salesforce fields, including custom ones, and checks that the connection works.

   ![The Salesforce Configuration window with the Refresh Fields button highlighted](/img/salesforce-integration/refresh_fields.png)

The sync can take 2 to 5 minutes, depending on the size of your Salesforce org.

## Step 4: Generate documents from Salesforce data

<span id="creating-your-first-document"></span>

**Pick a template and choose Salesforce as the source.**

1. On the **Home** page, click **Create a document** under the chat box. It opens in a new tab. If your **Home** page shows tiles instead, click **Create a Document/Presentation**.
2. Click a template: a Word template makes a document, a PowerPoint template makes slides.

   ![The Select Template page with a Word template highlighted](/img/salesforce-integration/template_selection_page.png)

3. On the **Generate Variables with AI** page, open the **Source** list under a variable. It says **No resource selected** until you pick one.
4. Click **Change Resource**.

   ![The Source list open under a variable with Change Resource highlighted](/img/salesforce-integration/source_change_dropdown.png)

5. Click the **App Library** tab.

   ![The Change Resource window with the App Library tab highlighted](/img/salesforce-integration/app_library_interface.png)

6. Click **CRM**.

   ![The App Library with the CRM category highlighted](/img/salesforce-integration/CRM_category_selection.png)

7. Click **Salesforce**.

   ![The CRM integrations with the Salesforce tile highlighted](/img/salesforce-integration/Salesforce_selection.png)

8. Check that the Salesforce Agent shows **Configured**, then click **Continue**.

   ![The Salesforce Agent marked Configured, with the Continue button highlighted](/img/salesforce-integration/salesforce_continue_button.png)

<span id="using-the-salesforce-agent"></span>

**Tell the AI what to write.**

1. Optional: next to **Source**, click **Select Records** to point the AI at specific accounts, opportunities, contacts or other records.

   ![A variable with Salesforce as its source and the Select Records button highlighted](/img/salesforce-integration/record_selection_interface.png)

2. Pick a record type on the left, select the records you need, and click **Save Selection**.

   ![The Salesforce Record Picker with an account selected and the Save Selection button highlighted](/img/salesforce-integration/record_selection_process.png)

3. In the variable's **Smart Prompt**, type what you want in plain English.
4. Click **Continue**. Generating usually takes 30 seconds to 2 minutes.

   ![A variable with its Smart Prompt filled in, one record selected and the Continue button highlighted](/img/salesforce-integration/prompt_input_interface.png)

5. Check that the generated text is correct, and edit what you need.

Example prompts:

- "Create a professional proposal section for the selected opportunity using the account's information"
- "Generate a follow-up slide summarizing our recent meeting with this account"
- "Create a company overview report using the selected account data"
- "Draft a project kickoff overview for the selected opportunity and contacts"

<details>
<summary>Optional: get better results from the AI <small>1 min read</small></summary>

### Getting the best results {#getting-the-best-results}

<span id="tips-for-success"></span>
<span id="advanced-tips"></span>

- **Be specific.** "Create a detailed Q3 marketing proposal section for ABC Corp with pricing and timeline" works better than "Create a proposal".
- **Select only records that matter for the document.** For a proposal, pick the account, opportunity and contacts, and mention the products or services. For a report, pick the accounts and opportunities, and give the date range and the kind of analysis you want. For a follow-up, pick the people who attended, and mention the next steps.
- **Keep your Salesforce data current.** Fill in account details, opportunity values and close dates, and name things the same way everywhere.
- **Generate again** if the first result isn't right, and save the prompts that work.

</details>

## Send for signature with TurboSign for Salesforce

TurboSign for Salesforce lets your team send a TurboDocx document for e-signature straight from a Salesforce record. The document fills itself from the record's fields, the signers come from the record, and when everyone has signed, the signed PDF and its audit trail are saved back to the record. The record can also move to a new stage automatically, for example **Closed Won**.

### How it works

1. An admin builds a **document setup** once: which TurboDocx template to use, which Salesforce fields fill it, who signs, and where each person signs.
2. A sales rep opens a record, clicks **Send for Signature**, reviews the filled-in values and the finished document, and clicks **Send**.
3. Each signer gets an email, verifies their identity if your organization requires it, and signs in the browser.
4. When the last signer finishes, TurboDocx writes the signed PDF and the audit trail to the record's files and updates the stage you chose.

Your TurboDocx API key never sits in a Salesforce field. It is stored encrypted in a Salesforce **External Credential** and added to each request by Salesforce itself, so nobody can read it back from Setup.

### TurboSign for Salesforce guides

| If you want to… | Read |
|---|---|
| Install the package in your Salesforce org | [Install TurboSign for Salesforce](/docs/Integrations/turbosign-for-salesforce/install) |
| Find the install link for your org type, or check your installed version | [One-click install links](/docs/Integrations/turbosign-for-salesforce/install-links) |
| Set everything up in Salesforce Setup, click by click | [Set up TurboSign for Salesforce](/docs/Integrations/turbosign-for-salesforce/setup) |
| Send a document and see what signers experience | [Send a document for signature](/docs/Integrations/turbosign-for-salesforce/send-and-sign) |
| Configure it from the Salesforce CLI after installing | [Scripted setup for admins](/docs/Integrations/turbosign-for-salesforce/scripted-setup) |
| Fix an error message | [Troubleshooting TurboSign for Salesforce](/docs/Integrations/turbosign-for-salesforce/troubleshooting) |

### What you need for TurboSign for Salesforce

- A Salesforce org where you are a System Administrator, on an edition that can run it. See [Which Salesforce orgs can use it](#which-salesforce-orgs-can-use-it).
- A TurboDocx account with TurboSign, plus an **API key** and your **Organization ID**. See [Getting your credentials](/docs/TurboSign/API-Signatures#getting-your-credentials).
- A TurboDocx template. Every spot where someone signs must already be in the template as a text token, for example `{sig}`.
- To save signed files back to Salesforce: the Salesforce connection from [Steps 1 to 3](#step-1-create-a-private-salesforce-external-client-app), checked against [Check the connection for TurboSign for Salesforce](#check-the-connection-for-turbosign-for-salesforce). Saving signed files back depends on TurboDocx's Salesforce write-back feature, which is part of TurboDocx and uses that connection to save the signed PDF to the record. The Salesforce integration is included on the TurboDocx **Pro** and **Enterprise** plans. Sending for signature works without it.

### Check the connection for TurboSign for Salesforce

TurboDocx saves each signed PDF back to Salesforce through this connection. If you already used the Salesforce integration before installing TurboSign for Salesforce, check that your connection meets everything below.

- **Connect the same Salesforce org the package is installed in.** The package sends its Salesforce org ID with each document. When the document is signed, TurboDocx saves the files through the connection to that same org. Only active connections of active TurboDocx users count. If no connection matches the org, nothing is saved, and TurboDocx records the failure. Saving signed files back needs TurboSign for Salesforce 1.1.0 or later, which sends the org ID. Earlier versions still send and sign, but the signed files are not saved back.
- **Connect with the right Salesforce user.** That user must be able to create files and edit the records you send from, including the field you pick under **On Completion**. A dedicated integration user works best, so the connection doesn't break when a person leaves or changes their password.
- **You can connect more than one Salesforce org.** For example, connect both a sandbox and production. Each send uses the connection to the org it was sent from. To connect a sandbox, see [Connect a sandbox](#configure-salesforce-integration).
- **Check the app's scopes.** The connection needs the **api** scope, the **refresh_token** (offline access) scope, and the **openid** scope, because TurboDocx checks which Salesforce org each connection belongs to. See [Configure API Settings](#configure-api-settings). If you added **openid** to an existing app, reconnect Salesforce in TurboDocx.
- **Leave the refresh token policy as Salesforce sets it.** See [Edit Policies](#edit-policies) for the 30-day limit and what happens if the connection stops working.

Sending documents for signature works without this connection. You need it to save the signed files and the signing status back to Salesforce.

### Which Salesforce orgs can use it

Your Salesforce **edition** decides whether TurboSign for Salesforce can run in your org. The **install method** decides who puts it there.

TurboSign for Salesforce includes custom Apex code, so it needs an edition that runs custom Apex.

| Salesforce edition | Can use TurboSign for Salesforce |
|---|---|
| Enterprise | Yes |
| Unlimited | Yes |
| Performance | Yes |
| Developer Edition | Yes |
| Sandboxes of the editions above | Yes |
| Professional | No |
| Group | No |
| Starter, Pro Suite, Essentials | Not supported |

Professional and Group editions block custom Apex unless it ships in a managed package that passed the Salesforce AppExchange security review. TurboSign for Salesforce is not offered that way today. If you are on Starter, Pro Suite, or Essentials, or you are not sure which edition you have, check with your Salesforce account rep.

#### How it gets installed

| Method | Who can do it | Upgrades and removal |
|---|---|---|
| **[One-click install link](/docs/Integrations/turbosign-for-salesforce/install-links)** | Any Salesforce admin in your org, by clicking the link | A new version installs over the old one. Uninstall in one click. |
| **[Deploy from source](/docs/Integrations/turbosign-for-salesforce/install#deploy-from-source-with-the-salesforce-cli)** with the Salesforce CLI | A developer, using `sf project deploy start` | Manual. Deploying to production runs your org's Apex tests, which must reach 75% code coverage. |

There are two ways to install, and step-by-step instructions for both are in [Install TurboSign for Salesforce](/docs/Integrations/turbosign-for-salesforce/install). The method doesn't change which orgs can run TurboSign for Salesforce. It changes whether your own admin can install it, or whether someone has to deploy it for you. Either way, the person installing needs permission to install packages, which the **System Administrator** profile has.

## Troubleshooting {#troubleshooting-}

These entries cover the connection and document generation. For TurboSign for Salesforce error messages, such as a signed PDF that never appears on the record, see [Troubleshooting TurboSign for Salesforce](/docs/Integrations/turbosign-for-salesforce/troubleshooting).

### "I Can't Find the Setup Menu in Salesforce"

Click the gear icon in the top right corner of Salesforce, then click **Setup**. If it isn't there, you may need System Administrator permissions.

### "I Can't Find 'New External Client App'"

In **Platform Tools > Apps > App Manager**, open the **New App** list and choose **New External Client App** (not "New Lightning App"). If the option is missing, you may need System Administrator permissions. Some Salesforce orgs have different permission requirements.

### "Invalid Consumer Key/Secret" Error

The key or secret was most likely not copied in full. They are quite long.

- Copy both again, with no spaces at the beginning or end.
- Check that your External Client App is still active.
- Complete the identity check when you click **Consumer Key and Secret**.
- If it still fails, create a new External Client App and use its key and secret.

### "Permission Denied" Error

A scope or a permission is most likely missing.

- Check that the app has the OpenID, API, Web and Refresh token scopes. See [Step 1](#configure-api-settings).
- Check that you are a System Administrator in your Salesforce org.
- Check that the app is enabled and its policies match [Step 2](#edit-policies).

### "redirect_uri_mismatch" Error

The callback URL in your External Client App must be exactly `https://api.turbodocx.com/oauth/salesforce/callback`.

If it is, wait a few minutes and try again. Changes to the app, such as the callback URL or its policies, can take several minutes (up to about 10) to apply, and signing in to a sandbox or scratch org through `test.salesforce.com` may return this error until then. You can also sign in through your org's My Domain login URL.

### "Reconnect Salesforce" Message in TurboDocx

TurboDocx can no longer use the connection, for example because a Salesforce admin revoked it or the connected user can no longer log in. TurboDocx also emails your organization's admins.

1. Open **Settings > Features and integrations** and click **Configure SalesForce** on the Salesforce card. The message shows in that window, not on the card itself.
2. Click **Reconnect Salesforce** and log in again.

Reconnecting is safe: your current connection keeps working until the new one succeeds. If you use TurboSign for Salesforce, signed files that couldn't be saved while the connection was down arrive on their own if you reconnect within about a day. See [The signed PDF never appears on the record](/docs/Integrations/turbosign-for-salesforce/troubleshooting#the-signed-pdf-never-appears-on-the-record).

### "No Records Found" in TurboDocx

First check that your Salesforce org has records of that type (accounts, opportunities, contacts). If it does:

- In **Settings > Features and integrations**, click **Configure SalesForce**, then **Refresh Fields**.
- Check that your External Client App has the right scopes and policies.

### "The Agent Doesn't Understand My Instructions"

Make the prompt more specific, in simple words. Say what type of text you want (email, proposal, report), and select more specific records.

Still stuck? Take a screenshot of any error message, note the step you are on, and contact TurboDocx support.

## Security and Privacy

<span id="how-your-data-is-protected"></span>

- **Sign-in:** the connection uses OAuth 2.0.
- **Access:** the connection uses your Salesforce user's API access, so it can only reach what that user can reach. In practice TurboDocx reads the fields you map. If you use [TurboSign for Salesforce](#send-for-signature-with-turbosign-for-salesforce), it also adds signed files to records and can update the one field you choose under **On Completion**.
- **Transfers:** all data transfers are encrypted.

<span id="best-practices"></span>

Don't share your consumer key and secret, and review the connected apps in your Salesforce org from time to time.

<span id="whats-next-"></span>
<span id="now-you-can-"></span>
<span id="next-steps-"></span>
<span id="getting-help"></span>
