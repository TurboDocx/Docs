---
title: Bulk Signature Sending
sidebar_position: 3
description: Send personalized documents for e-signature to hundreds of recipients at once. Upload a spreadsheet, map columns, and submit batches from the TurboDocx UI.
keywords:
  - bulk signature sending
  - bulk send
  - bulk mail merge
  - mail merge signatures
  - batch signature
  - mass document signing
  - bulk e-signature
  - spreadsheet upload
  - CSV signature sending
  - Excel signature sending
  - multiple recipients
  - batch sending
  - bulk document workflow
  - turbosign bulk
  - turbodocx bulk send
  - signature automation
  - bulk signature wizard
  - column mapping
  - auto-match variables
  - signature field configuration
  - multi-recipient signing
  - document personalization
  - batch processing
  - bulk sending pro
  - mail merge wizard
  - spreadsheet mail merge
  - bulk signature collection
  - high-volume signatures
  - personalized documents
  - batch document signing
---

# Bulk Signature Sending

Send one template to many people at once, each with their own details and signature fields. You upload a spreadsheet, match its columns to the template, check a preview and submit the batch.

<div className="dx-meta">

- **About 10 minutes**
- You need: the **Pro plan**, and a template with variables
- A CSV or Excel (`.xlsx`) file with one row for each document
- One signature credit for each document

</div>

<span id="what-youll-learn"></span>

## Before You Begin

**Plan.** Bulk sending is only on the [Pro plan](https://www.turbodocx.com/pricing). On other plans, the **Bulk Send** button has an upgrade badge and opens the upgrade window.

<span id="spreadsheet-preparation"></span>

**Spreadsheet.** The first row must hold column headers. Name them like your template's variables so the wizard can match them for you. Check the email addresses, and remove empty rows and columns. For CSV files, use UTF-8 encoding.

<span id="credit-management"></span>

**Credits.** Each document uses 1 credit, however many people sign it. A batch of 100 documents uses 100 credits.

:::warning
Credits for the whole batch are taken when you submit. Credits for documents that fail or are cancelled are refunded. Check your credit balance first.
:::

<span id="tips--best-practices"></span>
<span id="start-small"></span>

If this is your first batch, try it with 5 to 10 rows.

## Step 1: Open the Bulk Send Wizard

1. In the left menu, under **Documents**, click **Templates**, then **All templates**.
2. Open the template you want to send. You land on the **Edit Template & Preferences** page.
3. At the top, click **Bulk Send**.

![The template page with the Bulk Send button highlighted at the top](/img/turbosign/bulk/bulk-send-button.jpeg)

## Step 2: Upload Your Spreadsheet

<span id="how-to-upload"></span>
<span id="supported-formats"></span>

1. Drop your `.csv` or `.xlsx` file on the upload area, or click **Browse Files**.

   ![The Upload Spreadsheet step with the upload area highlighted](/img/turbosign/bulk/spreadsheet-upload.jpeg)

2. If your Excel file has several sheets, pick one under **Sheet**.

   <span id="what-youll-see"></span>

3. Check the preview. It shows your column headers and the first 5 rows.
4. Click **Next**.

![The spreadsheet preview with three rows of names, emails and document titles, and the Next button highlighted](/img/turbosign/bulk/spreadsheet-preview.jpeg)

## Step 3: Map Columns & Configure Recipients

<span id="3a-map-template-variables"></span>

**Match the variables.** Under **Template Variables**, each variable needs a source:

- **A column.** The wizard matches similar names for you and marks them **Auto-matched**. For example, a `client_email` column matches a `{clientEmail}` variable. To change a match, pick another column.
- **A signature field.** Click **Sign** next to the variable. The recipient then signs it or fills it in.
- **Nothing.** Choose **Empty Value**.

![The Map Columns step with one variable matched to a column and two set as signature and date fields](/img/turbosign/bulk/column-mapping.jpeg)

![A variable with the Sign button highlighted](/img/turbosign/bulk/signature-field-toggle.jpeg)

If the template has a [saved signature setup](./Signature-Setups-on-Templates.md), its fields are used and you don't need to click **Sign**. As soon as you do, your own fields are used instead.

<span id="3b-configure-signature-fields"></span>
<span id="signature-fields"></span>

**Set up each signature field.** Choose its type, and who fills it in:

| Field type | What it holds |
|------------|-------------|
| **Signature** | A full signature |
| **Initial** | Initials |
| **Date** | A date |
| **Full Name**, **First Name**, **Last Name** | The signer's name |
| **Email** | An email address |
| **Title** | A job title |
| **Company** | A company name |
| **Text Input** | Any text |
| **Checkbox** | A tick to confirm |

These settings are optional, and depend on the type:

- **Default Value** fills the field in advance. The signer can check or edit it.
- **Read Only** lets the signer see the value but not change it. It needs a default value.
- **Multiline** lets a text field hold several lines.
- **Fixed Date (optional)** prints that date. Leave it blank to use the day each person signs.

<span id="3c-add-recipients"></span>

**Say who signs.** Under **Recipient Settings**:

1. For each recipient, pick the **Email Column** and the **Name Column**.
2. For more signers on each document, click **Add Recipient**. You can have up to **10**.
3. To send copies, pick a column under **CC Email**. A cell can hold several addresses, separated by commas or semicolons.

![The Recipient Settings with an email column and a name column chosen for Recipient 1, and the CC Email list below](/img/turbosign/bulk/recipient-config.jpeg)

<details>
<summary>Optional: give each document its own name <small>1 min read</small></summary>

<span id="3d-document-naming-optional"></span>

Documents are named after the template unless you build a name under **Document Name**:

- **Insert Column** adds a value from your spreadsheet, such as a "DocumentTitle" column.
- **Insert Date** adds the current date.
- **Add Separator** adds a space, hyphen, underscore or period.
- **Add Text** adds fixed text.

Drag the parts to reorder them. The wizard shows the name your first row would get.

![The Document Name builder with the Insert Column button highlighted](/img/turbosign/bulk/document-naming.jpeg)

</details>

<span id="3e-validation"></span>

**Clear the red messages.** You can't click **Next** until each of these is true:

| Requirement | What it means |
|-------------|---------------|
| At least one signature field | Yours, or one from the template's saved signature setup |
| Every variable has a source | A column, a signature field or an empty value |
| Recipient email and name | Every recipient has both columns |
| Valid email addresses | Every address in those columns is valid |
| A field for each recipient | Everyone has at least one field |
| Something to fill in | Everyone has at least one field that isn't read-only |
| Defaults for read-only fields | Every read-only field has a default value |

## Step 4: Preview

Check what your recipients will get. The document is on the right, with the values for that row in the **Variable** and **Value** table.

<span id="what-youll-see-1"></span>

1. Click **Next** and **Prev** above the table to look at several rows, not just the first.
2. Look for empty values, and for long text that breaks the layout.
3. Click **Next** at the bottom.

![The preview of the first row's document, with its values in a table on the left and the Next button highlighted](/img/turbosign/bulk/preview.jpeg)

## Step 5: Review & Submit

<span id="what-to-review"></span>

1. In **Batch Name**, type a name you will recognize later. It starts as the template's name.
2. Check the number of documents and the first recipients.

<span id="submitting"></span>

3. Click **Submit Batch**.

![The Review & Submit step with the batch name, three recipients and the Submit Batch button highlighted](/img/turbosign/bulk/submit-batch.jpeg)

The wizard closes and the documents are created and sent in the background.

## Monitoring Your Batch

<span id="how-to-get-there"></span>

In the left menu, under **TurboSign**, click **Signatures**. Then click **Bulk Batches** at the top.

![The Signatures page with the Bulk Batches button highlighted](/img/turbosign/bulk/bulk-batches-nav.jpeg)

<span id="batch-dashboard"></span>

Each batch shows its status, when it was created and updated, and four counts: **Total Jobs**, **Succeeded**, **Failed** and **Pending**. A job is one document.

![The batches list with one pending batch of three documents](/img/turbosign/bulk/batches-dashboard.jpeg)

<span id="batch-statuses"></span>

| Status | What it means |
|--------|-------------|
| **Ingesting** | The batch is being set up |
| **Pending** | The batch is waiting to start |
| **Processing** | Documents are being created and sent |
| **Completed** | All jobs finished. Some may have failed |
| **Failed** | The batch hit a critical error |
| **Cancelled** | The batch was cancelled |

<span id="filtering--search"></span>

You can search by batch name, filter by status and time period, and sort by column.

## Troubleshooting

### Why can't I click Next on the Map Columns step? {#the-next-button-is-disabled-on-step-3}

Something on the step is missing. Scroll to the red message: it names the problem. Usually it is a variable without a source, a recipient without a field or an invalid email address.

### Why isn't the preview loading? {#preview-pdf-isnt-loading}

A complex template can take a few moments. If it still doesn't load, go to another row and back. If that fails, check the template for errors that would stop a document from being generated.

### Why is my batch stuck in Processing? {#batch-stuck-in-processing}

It is probably still working. Each document is generated, turned into a PDF and sent, and most batches finish within 30 minutes. Check the job counts in the batches list. If nothing has changed for over an hour, contact support.

### Why did some jobs fail? {#some-jobs-failed-in-my-batch}

Usually because of an invalid email address, a template error with that row's data or a temporary problem. Open the batch and read the job's error, fix the data, then submit a new batch with only those rows.

## What's Next?

- [How to Get a Document Signed](/docs/TurboSign/Setting-up-TurboSign): send one document
- [TurboSign Bulk API Integration](/docs/TurboSign/API-Bulk-Signatures): send in bulk from your own code
- [Webhooks](/docs/TurboSign/Webhooks): be notified when documents are signed
- [Managing Your Signatures](/docs/TurboSign/Managing-Your-Signatures): track, resend, void and download
