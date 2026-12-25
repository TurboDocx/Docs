---
title: ConnectWise PSA Integration
sidebar_position: 6
description: Generate proposals, contracts, and service reports from ConnectWise PSA. Automate documents from companies, contacts, and opportunities.
keywords:
- connectwise psa document automation
- connectwise to proposal
- connectwise contract generation
- connectwise service report automation
- connectwise ai presentation generation
- connectwise ai powerpoint generation
- psa document automation
- connectwise integration documents
- automated connectwise proposals
- connectwise data to document
- psa quote automation
- connectwise opportunity to proposal
- connectwise company documents
- automated psa documents
- connectwise ai document generation
- psa proposal automation
- connectwise contract automation
- connectwise service ticket reports
- connectwise project documentation
- connectwise sales automation
- psa integration documents
- connectwise presentation automation
- connectwise document generation
- connectwise ai reports
- psa ai automation
- professional service automation
---

# Automate Documents from ConnectWise PSA Data

Connect ConnectWise PSA to TurboDocx to fill documents, proposals and presentations with your companies, contacts, opportunities, tickets and agreements. You create a read-only API user in ConnectWise, then enter its keys in TurboDocx.

<div className="dx-meta">

- You need: admin access to your ConnectWise PSA account
- Your ConnectWise server address and a client ID from [developer.connectwise.com/ClientID](https://developer.connectwise.com/ClientID)
- The **Administrator** role in TurboDocx

</div>

<span id="before-you-begin"></span>
<span id="what-you-can-create"></span>

You can use ConnectWise data in statements of work, ticket summaries, client reports, technical documentation, implementation guides and executive briefs.

## Step 1: Create a Read-Only Security Role {#step-1-create-a-security-role-and-api-member}

<span id="a-create-a-read-only-security-role"></span>

The role decides what TurboDocx can see. Every permission is at the **Inquire** level, which lets it read data but not change anything.

1. Log in to ConnectWise PSA.
2. In the left navigation, click **System**, then **Security Roles**.

   ![The ConnectWise System menu with Security Roles highlighted](/img/connectwise_integration/SecurityRoleCreation.png)

3. In the top left corner, click **+** to create a role.
4. Set the **Role ID** to `TurboDocxIntegration`.
5. Set the permissions in the table below.
6. Save the role.

<span id="appendix-permission-requirements-explained"></span>
<span id="company"></span>
<span id="finance"></span>
<span id="projects"></span>
<span id="sales"></span>
<span id="service-desk"></span>
<span id="system"></span>
<span id="time-and-expense"></span>
<span id="company-permissions"></span>
<span id="finance-permissions"></span>
<span id="project-management-permissions"></span>
<span id="sales-permissions"></span>
<span id="service-desk-permissions"></span>
<span id="system-permissions"></span>
<span id="time-and-expense-permissions"></span>

| Area | Permission | Level | Why TurboDocx needs it |
|---|---|---|---|
| Company | **Company Maintenance** | Inquire All | Without this, TurboDocx can't query what companies exist for document generation |
| Company | **Company/Contact Group Maintenance** | Inquire All | Provides access to company and contact grouping data for organizational document generation |
| Company | **Configurations** | Inquire All | Enables access to company configuration data for technical documentation and reports |
| Company | **Contacts** | Inquire All | Essential for retrieving contact data to populate documents with recipient information |
| Company | **CRM/Sales Activities** | Inquire All | Without this, TurboDocx can't access sales activity data for inclusion in reports and proposals |
| Company | **Manage Attachments** | Inquire All | Required to access existing attachments for document templating |
| Company | **Notes** | Inquire All | Allows TurboDocx to review company and contact notes for inclusion in generated documents |
| Company | **Reports** | Inquire All | Provides access to existing report data for comprehensive document generation |
| Company | **Team Members** | Inquire All | Required to identify team members for assignment and attribution in generated documents |
| Finance | **Agreement Invoicing** | Inquire All | Provides access to agreement invoicing data for generating billing documents and financial reports |
| Finance | **Agreement Sales** | Inquire All | Enables access to agreement sales data for creating sales reports and contract documentation |
| Finance | **Agreements** | Inquire All | Provides access to agreement data for generating contracts, SOWs, and billing documents |
| Finance | **Billing View Time** | Inquire All | Allows access to time tracking data for creating detailed billing reports and invoices |
| Finance | **Invoicing** | Inquire All | Enables access to invoicing data for generating financial reports and billing summaries |
| Finance | **Reports** | Inquire All | Provides access to financial reporting data for comprehensive document generation |
| Projects | **All Permissions** | Inquire All | Comprehensive access to all project data enables generation of project documentation, status reports, and project summaries |
| Sales | **Closed Opportunity** | Inquire All | Provides access to closed opportunity data for won/lost analysis and historical sales reporting |
| Sales | **Opportunity** | Inquire All | Essential for accessing active opportunity data to generate proposals, quotes, and sales reports |
| Sales | **Sales Orders** | Inquire All | Enables access to sales order data for order documentation and fulfillment tracking |
| Sales | **Sales Orders Finance** | Inquire All | Provides access to financial aspects of sales orders for billing and revenue reporting |
| Service Desk | **Change Approvals** | Inquire All | Provides access to change approval data for compliance and change management reporting |
| Service Desk | **Close Service Tickets** | Inquire All | Allows access to completed ticket data for historical reporting and closure documentation |
| Service Desk | **Merge Tickets** | Inquire All | Enables access to merged ticket data for comprehensive service history tracking |
| Service Desk | **Reports** | Inquire All | Provides access to service desk reporting data for comprehensive document generation |
| Service Desk | **Resource Scheduling** | Inquire All | Provides access to scheduling data for resource allocation reports and planning documents |
| Service Desk | **Service Tickets** | Inquire All | Essential for accessing ticket data to generate service reports and client summaries |
| Service Desk | **Service Tickets - Finance** | Inquire All | Enables access to ticket financial data for billing reports and cost analysis |
| System | **Member Maintenance** | Inquire All | Required to identify team members for assignment and attribution in generated documents |
| System | **My Company** | Inquire All | Provides access to company configuration and branding information for document customization |
| Time and Expense | **Time Entry** | Inquire | Enables access to time tracking data for billing reports and project summaries |

## Step 2: Add an API Member {#b-add-api-member}

ConnectWise PSA uses "API Members" for connections like this one.

1. Go to **System**, then **Members**.

   ![The ConnectWise System menu with Members highlighted](/img/connectwise_integration/NavigateToCWMembers.png)

2. Click the **API Members** tab.

   ![The Members page with the API Members tab highlighted](/img/connectwise_integration/ClickAPIMembers.png)

3. Click **+** to add a member.

   ![The API Members tab with the plus button highlighted](/img/connectwise_integration/ClickPlusOnAPIMembers.png)

4. Fill in the form:
   - **Member ID**: `TurboDocx`
   - **Role ID**: `TurboDocxIntegration`
   - **Level**: Corporate
   - **Name/Email**: your ConnectWise admin, for example `CWAdmin@yourcompany.com`
   - **Location** and **Business Unit**: both are required

   ![The new API member form with the member ID, member name and role ID highlighted](/img/connectwise_integration/FillOutAPIMember.png)

## Step 3: Generate the API Keys {#c-generate-api-keys}

1. Go to **API Keys**.

   ![The Members page with the API Keys tab highlighted](/img/connectwise_integration/ClickAPIKeys.png)

2. Click **+** and name the key `TurboDocx Key`.
3. Save, then copy the **Public** and **Private** keys and store them somewhere safe.

## Step 4: Connect ConnectWise in TurboDocx {#step-2-configure-turbodocx}

<span id="enter-required-information"></span>

1. In TurboDocx, click your **account avatar** at the bottom of the left menu, then click **Settings**.
2. In the menu on the left of the Settings page, click **Features and integrations**.
3. On the **Connectwise PSA** card, click **Configure Connectwise**.

4. Fill in the form:
   - **Connectwise Region**: North America, Europe, Australia or Demo. If your server isn't listed, choose **Other (Custom URL)** and type its address in **Tenant Endpoint**, for example `https://yourcompany.connectwise.com`
   - **Company Name (Site or Company ID)**: your ConnectWise Site or Company ID
   - **Public Key** and **Private Key**: the keys from Step 3
   - **Client ID**: your ConnectWise client application ID

   ![The Connectwise PSA Settings window with the region, company name, keys and client ID highlighted](/img/connectwise_integration/TurboDocxFields.png)

5. Click **Save Settings**.
6. Click **Test Connection**. The button appears after you save. It signs in to ConnectWise with your keys and reads a few companies, so you know the connection works.

## Step 5: Generate Documents from ConnectWise {#step-3-generate-documents-from-connectwise}

1. On the **Home** page, click **Create a document** under the chat box. If your **Home** page shows tiles instead, click **Create a Document/Presentation**.
2. Click the template you want to use.
3. On the **Generate Variables with AI** page, open the **Source** list under a variable and click **Change Resource**.
4. On the **App Library** tab, click **MSP Tools**, then **ConnectWise PSA Agent**.

   ![The MSP Tools integrations with the ConnectWise PSA Agent tile highlighted](/img/connectwise_integration/ClickonConnectWisePSAAgentInAppLibrary.png)

5. Click **Continue**.
6. Optional: next to **Source**, click **Select Records**. Pick a record type (companies, contacts, opportunities, tickets or agreements), select the records you need, and click **Save Selection**.

   ![The Connectwise PSA Record Picker with the record types on the left and a list of companies](/img/connectwise_integration/AccessToRecordsCWInTurbo.png)

7. In the variable's **Smart Prompt**, type what you want, then click **Continue**.

<span id="example-prompts"></span>

Example prompts:

- "Create an SOW for this project with timelines, configurations, and tasks."
- "Generate a config documentation PDF for selected assets."
- "Summarize all open tickets for this company."

## Troubleshooting

### "Invalid Credentials" Error

One of the values in the settings is most likely wrong.

- Check the API keys, the company name (Site or Company ID), the client ID, and the region or tenant endpoint.
- Check that the API member is active and its role has the permissions in [Step 1](#step-1-create-a-security-role-and-api-member).

### "Connection Failed" Error

Check that the region or tenant endpoint is correct, then click **Test Connection** again. Also check that your ConnectWise account has data to read.

### "Permission Denied"

The API member's role is missing a permission. Compare it with the table in [Step 1](#step-1-create-a-security-role-and-api-member).

Still stuck? Take a screenshot of any error message, note the step you are on, and contact TurboDocx support.

## Security and Privacy

- **Access:** TurboDocx only reads your data. It can't change anything in ConnectWise.
- **Transfers:** all data transfers are encrypted.
- **Keys:** TurboDocx keeps your API keys until you click **Delete Configuration** in the Connectwise PSA settings.
- **Stopping access:** you can revoke the keys in ConnectWise at any time.

<span id="final-thoughts"></span>
