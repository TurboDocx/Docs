---
title: HubSpot Integration
sidebar_position: 4
description: Transform HubSpot data into professional documents, proposals, and presentations. Create personalized deliverables powered by AI.
keywords: 
  - hubspot integration
  - crm documents
  - hubspot to document
  - hubspot proposal generator
  - hubspot report maker 
  - crm document automation
  - hubspot data export
  - customer data documents
  - hubspot contact documents
  - hubspot deal proposals
  - automated crm reporting
  - hubspot document generation
  - crm to powerpoint
  - hubspot ai documents
  - hubspot custom fields
  - hubspot private app
  - hubspot api integration
  - crm data visualization
  - hubspot workflow automation
  - hubspot business documents
---

# Turn Your HubSpot Data into Professional Documents & Presentations

Connect HubSpot to TurboDocx to fill documents, proposals and presentations with your real contacts, companies and deals. You create a private app in HubSpot, then paste its access token into TurboDocx.

<div className="dx-meta">

- **About 10 minutes**
- You need: a HubSpot account with Private App access (free or paid), and admin rights to create an app
- The **Administrator** role in TurboDocx

</div>

<span id="before-you-begin"></span>
<span id="what-you-can-create"></span>

You can use HubSpot data in client proposals, contact reports, meeting summaries, sales presentations and follow-up documents.

## Step 1: Create a HubSpot Private App {#step-1-creating-your-hubspot-private-app}

A private app gives TurboDocx permission to read your HubSpot data, and only the data you choose.

<span id="navigate-to-hubspot-developer-settings"></span>
<span id="navigate-to-integrations"></span>
<span id="create-your-private-app"></span>

1. Go to [hubspot.com](https://hubspot.com) and log in.

   ![The HubSpot home page after logging in](/img/hubspot-integration/hubspot-dashboard.png)

2. In the top right corner, click the **Settings** gear.

   ![The HubSpot top bar with the Settings gear highlighted](/img/hubspot-integration/hubspot-settings.png)

3. In the left sidebar, click **Integrations**, then **Private Apps**.
4. Click **Create a private app**. If you don't see the button, you may need admin permissions.

   ![The HubSpot settings with Integrations, Private Apps and the Create a private app button numbered 1 to 3](/img/hubspot-integration/create-private-app-steps.png)

5. Fill in the basic information:
   - **App name**: a name you will recognize later, such as "TurboDocx Integration"
   - **Description**: for example "This connects my HubSpot data to TurboDocx for document and presentation generation"
   - **Logo**: optional

   ![The Basic Info tab of the private app with the name and description fields highlighted](/img/hubspot-integration/app-logo-description.png)

## Step 2: Add the Scopes {#configure-app-permissions-the-important-part}

Scopes tell HubSpot which data TurboDocx can read. There are 48 to add.

<span id="how-to-add-each-scope"></span>

1. Click the **Scopes** tab, then click **Add new scope**.

   ![The Scopes tab with the Add new scope button highlighted](/img/hubspot-integration/add-scope-step.png)

2. In the search box, type the scope name exactly as it is written in the list below, including every dot and dash.

   ![The Add new scope panel with its search box and a list of scopes](/img/hubspot-integration/scope-adding-step.png)

3. Tick the matching result.
4. Repeat for every scope in the list.

   ![The Add new scope panel with several scopes ticked](/img/hubspot-integration/checked-scopes.png)

**CRM Lists:**
- `crm.lists.read`

**CRM Objects (the big list):**
- `crm.objects.appointments.read`
- `crm.objects.carts.read`
- `crm.objects.commercepayments.read`
- `crm.objects.companies.read`
- `crm.objects.contacts.read`
- `crm.objects.courses.read`
- `crm.objects.custom.read`
- `crm.objects.deals.read`
- `crm.objects.feedback_submissions.read`
- `crm.objects.goals.read`
- `crm.objects.invoices.read`
- `crm.objects.leads.read`
- `crm.objects.line_items.read`
- `crm.objects.listings.read`
- `crm.objects.marketing_events.read`
- `crm.objects.orders.read`
- `crm.objects.owners.read`
- `crm.objects.partner-clients.read`
- `crm.objects.partner-services.read`
- `crm.objects.products.read`
- `crm.objects.quotes.read`
- `crm.objects.services.read`
- `crm.objects.subscriptions.read`
- `crm.objects.users.read`

**CRM Pipelines:**
- `crm.pipelines.orders.read`

**CRM Schemas:**
- `crm.schemas.appointments.read`
- `crm.schemas.carts.read`
- `crm.schemas.commercepayments.read`
- `crm.schemas.companies.read`
- `crm.schemas.contacts.read`
- `crm.schemas.courses.read`
- `crm.schemas.custom.read`
- `crm.schemas.deals.read`
- `crm.schemas.invoices.read`
- `crm.schemas.line_items.read`
- `crm.schemas.listings.read`
- `crm.schemas.orders.read`
- `crm.schemas.quotes.read`
- `crm.schemas.services.read`
- `crm.schemas.subscriptions.read`

**Sales & Communication:**
- `sales-email-read`

**Scheduler:**
- `scheduler.meetings.meeting-link.read`

**Settings:**
- `settings.currencies.read`
- `settings.security.security_health.read`
- `settings.users.read`
- `settings.users.teams.read`

**Tax:**
- `tax_rates.read`

## Step 3: Create the App and Copy the Access Token {#create-your-app}

1. When all the scopes are added, click **Create app**.

   ![The list of selected scopes with the Create app button highlighted](/img/hubspot-integration/scope-added.png)

   HubSpot opens the page of your new app.

   ![The page of the new private app, on its Overview tab](/img/hubspot-integration/app-created.png)

2. Click the **Auth** tab.

   ![The page of the private app with the Auth tab highlighted](/img/hubspot-integration/click-on-auth.png)

3. Under **Access token**, click **Show token**, then **Copy**. Leave this page open: you need the token in the next step.

   ![The Auth tab with the access token and its Show token and Copy links highlighted](/img/hubspot-integration/access-token-copiying.png)

:::warning
Treat the access token like a password: it lets TurboDocx read the data you approved. If it is ever shared by accident, generate a new one here.
:::

## Step 4: Connect HubSpot in TurboDocx {#step-2-configuring-turbodocx}

<span id="navigate-to-turbodocx-settings"></span>
<span id="configure-hubspot-integration"></span>
<span id="sync-your-hubspot-data"></span>

1. In TurboDocx, click your **account avatar** at the bottom of the left menu.

   ![The TurboDocx left menu with the account avatar highlighted at the bottom](/img/hubspot-integration/open-account-menu.png)

2. Click **Settings**.

   ![The account menu with the Settings item highlighted](/img/hubspot-integration/settings-link.png)

3. In the menu on the left of the Settings page, click **Features and integrations**.

   ![The Settings menu with Features and integrations highlighted](/img/hubspot-integration/features-and-integrations.png)

4. On the **Hubspot** card, click **Configure Hubspot**.

   ![The Features and integrations page with the Hubspot card highlighted](/img/hubspot-integration/select-configure-hubspot.png)

   The configuration window opens.

   ![The HubSpot configuration window with an empty Access Token field](/img/hubspot-integration/hubspot-config-modal.png)

5. Paste the token from HubSpot into **Access Token**.

   ![The HubSpot configuration window with the Access Token field filled in](/img/hubspot-integration/hubspot-access-token-copied.png)

6. Click **Save Configuration**.

   ![The HubSpot configuration window with the Save Configuration button highlighted](/img/hubspot-integration/click-save-configuration.png)

7. Click **Refresh Fields**. The button appears once the token is saved. It loads your HubSpot fields, including custom ones, and checks that the token works.

   ![The HubSpot configuration window with the Refresh Fields button highlighted](/img/hubspot-integration/refresh-fields.png)

The sync can take 1 to 3 minutes.

## Step 5: Generate a Document from HubSpot Data {#step-3-using-your-hubspot-integration}

<span id="creating-your-first-document"></span>

**Pick a template and choose HubSpot as the source.**

1. On the **Home** page, click **Create a document** under the chat box. If your **Home** page shows tiles instead, click **Create a Document/Presentation**.

   ![The TurboDocx Home page with the tile for creating a document highlighted](/img/hubspot-integration/home-page.png)

2. Click the template you want to use.

   ![The Select Template page with a list of templates](/img/hubspot-integration/template-page.png)

3. On the **Generate Variables with AI** page, open the **Source** list under a variable and click **Change Resource**.

   ![The Source list open under a variable, with Change Resource in the menu](/img/hubspot-integration/change-resource.png)

4. Click the **App Library** tab.

   ![The Change Resource window with the App Library tab highlighted](/img/hubspot-integration/app-library.png)

5. Click **CRM**.

   ![The App Library with the CRM category highlighted](/img/hubspot-integration/crm-select.png)

6. Click **HubSpot**.

   ![The CRM integrations with the HubSpot tile highlighted](/img/hubspot-integration/select-hubspot.png)

7. Check that the HubSpot Agent shows **Configured**, then click **Continue**.

   ![The HubSpot Agent marked Configured, with the Continue button highlighted](/img/hubspot-integration/continue-click.png)

<span id="using-the-hubspot-agent"></span>

**Tell the AI what to write.**

1. Optional: next to **Source**, click **Select Records** to point the AI at specific contacts, deals or companies.

   ![A variable with HubSpot as its source and the Select Records button highlighted](/img/hubspot-integration/select-resource-btn.png)

2. Pick a record type on the left, select the records you need, and click **Save Selection**.

   ![The HubSpot Record Picker with two companies selected and the Save Selections button highlighted](/img/hubspot-integration/select-records.png)

3. In the variable's **Smart Prompt**, type what you want in plain English.
4. Click **Continue**. Generating usually takes 30 seconds to 2 minutes.

   ![A variable with its Smart Prompt filled in and the Continue button highlighted](/img/hubspot-integration/prompt-continue.png)

5. Check that the generated text is correct, and edit what you need.

Example prompts:

- "Create a professional proposal section for the selected deal using the contact's information"
- "Generate a follow-up slide summarizing our recent meeting with this contact"
- "Create a company overview report using the selected company data"
- "Draft a project kickoff overview for the selected deal and contacts"

<details>
<summary>Optional: get better results from the AI <small>1 min read</small></summary>

### Getting the best results {#getting-the-best-results}

<span id="tips-for-success"></span>
<span id="advanced-tips"></span>

- **Be specific.** "Create a detailed Q3 marketing proposal section for ABC Corp with pricing and timeline" works better than "Create a proposal".
- **Select only records that matter for the document.** For a proposal, pick the contact, deal and company, and mention the services or products. For a report, pick the companies and contacts, and give the date range and the kind of analysis you want. For a follow-up, pick the people who attended, and mention the next steps.
- **Keep your HubSpot data current.** Fill in contact details and deal values, and name things the same way everywhere.
- **Generate again** if the first result isn't right, and save the prompts that work.

</details>

## Troubleshooting

### "I Can't Find the Settings Gear in HubSpot"

It is in the top right corner of HubSpot, usually next to your profile picture. If you still can't find it, refresh the page, or log out and back in.

### "Invalid Access Token" Error

The token was most likely not copied in full. It is quite long.

- Copy it again, with no spaces at the beginning or end.
- Check that your HubSpot private app is still active.
- If it still fails, create a new private app and use its token.

### "Permission Denied" Error

A scope is most likely missing.

- Check that the private app has every scope in [Step 2](#configure-app-permissions-the-important-part).
- Check that you are an admin in your HubSpot account.
- Check that the private app is enabled and not deactivated.

### "No Records Found" in TurboDocx

First check that your HubSpot account has contacts, deals or companies. If it does:

- In **Settings > Features and integrations**, click **Configure Hubspot**, then **Refresh Fields**.
- Check that your HubSpot private app has the right scopes.

### "The Agent Doesn't Understand My Instructions"

Make the prompt more specific, in simple words. Say what type of text you want (email, proposal, report), and select more specific records.

Still stuck? Take a screenshot of any error message, note the step you are on, and contact TurboDocx support.

## Security and Privacy

<span id="how-your-data-is-protected"></span>

- **Sign-in:** TurboDocx connects with your private app's access token.
- **Access:** the scopes only let TurboDocx read your data, not change it.
- **Transfers:** all data transfers are encrypted.

<span id="best-practices"></span>

Don't share the access token, rotate it from time to time, and review which integrations have access to your data.

<span id="whats-next"></span>
<span id="now-you-can"></span>
<span id="next-steps"></span>
<span id="getting-help"></span>
