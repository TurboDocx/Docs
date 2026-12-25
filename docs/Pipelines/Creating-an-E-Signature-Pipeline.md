---
title: Creating an E-Signature Pipeline
sidebar_position: 2
description: Walkthrough of the pipeline wizard. Connect source library, define field extraction and routing, choose signers, and pick destination.
keywords:
  - create e-signature pipeline
  - pipeline wizard
  - automated signing setup
  - sharepoint intake library
  - signer resolution
  - destination folder
  - document routing rules
  - filename pattern
  - audit trail upload
  - pipeline configuration
  - unattended signing setup
  - cloud connector signer
---

# Creating an E-Signature Pipeline

Set up a pipeline that picks up PDFs from a SharePoint folder, sends them for signature and files the signed copies, with no one clicking anything.

<div className="dx-meta">

- **About 15 minutes**
- You need: the **Enterprise** plan with Pipelines turned on
- SharePoint connected for Pipelines, and a document library to watch
- A typical sample PDF, and who should sign

</div>

## Before You Begin

**Pipelines are an Enterprise feature.** If you don't see the option to create one, [contact us](https://www.turbodocx.com/contact) to enable it for your organization.

**An administrator must connect SharePoint first.** This is a one-time task, and you can't create a pipeline until it's done. The administrator:

1. Registers an Azure AD app in the Azure portal, with app-only and delegated permissions, admin consent and a client secret.
2. Opens the **Pipelines** settings gear and pastes the app's credentials into **Connect SharePoint**.

If that isn't you, send your IT team the [Connect SharePoint for Pipelines setup](./SharePoint-Pipelines-Troubleshooting-and-FAQ#setup-checklist-avoids-the-errors-above).

:::note
Pipelines run on their own SharePoint connection. The one in [Configuring SharePoint or OneDrive](../Advanced-Configuration/Configuring-Sharepoint-or-OneDrive) is only for importing and exporting templates.
:::

**To open the wizard:**

1. Click your **avatar** at the bottom of the left menu, then click **Settings**.
2. In the settings menu, click **Features and integrations**.
3. On the **Pipelines** card, click **Configure Pipelines**.
4. Click **New Pipeline**.

The steps are listed on the left: **Sample**, **Source**, **Extract & Route**, **Sign** and **Deliver**. On the right, **If this ran now** shows what the pipeline would do with your sample. Warnings there tell you what is left to set up. They aren't errors.

## Step 1: Upload a Sample

Drop a PDF on **Drop a sample PDF here**, or click to choose one, then click **Next**. Every later step is previewed on it.

Pick a document with your most common layout, not an unusual one. It must contain real text: a scanned or image-only PDF is refused.

![The Sample step with the PDF upload area highlighted](/img/creating-an-e-signature-pipeline/step1-sample.png)

## Step 2: Choose the Source {#step-2-source}

1. In **Pipeline name**, type a name such as "Vendor Invoice Signing".
2. Leave the switch next to it on **Active** to start watching as soon as you save, or turn it off to start **Paused**.
3. Under **Pick a source**, keep **SharePoint**. It is the only source for now.
4. Click **Browse SharePoint** and pick the document library to watch. The first time, you sign in to Microsoft.

![The Source step with SharePoint highlighted under the pipeline name](/img/creating-an-e-signature-pipeline/step2-source.png)

If there is nothing to pick, SharePoint isn't connected yet. See [Before You Begin](#before-you-begin).

:::warning
Every PDF added to this library is sent for signature, so use a library only for this pipeline. You can't change it once the pipeline is activated: you would have to create the pipeline again.
:::

<details>
<summary>Optional: move files once they are sent <small>1 min read</small></summary>

### Move Processed Files to a Sent Folder (Optional)

Turn on **Move files to a Sent folder once sent for signing**, then pick the folder. Each original moves there as soon as it is sent for signing, so the intake library shows only what still needs sending.

![The Source step with the Move files to a Sent folder switch highlighted](/img/creating-an-e-signature-pipeline/step2-source-move-to-sent.png)

The Sent folder must be different from the intake library. If they were the same, moving a file would start the pipeline again.

</details>

## Step 3: Extract & Route

Only **Signature Placement** is required here. Scroll down to it:

1. Click **Place Fields**.
2. Pick a field type, then click on the sample where it belongs. You can place signature, date, initial and other fields.
3. Place **at least one signature field**. You can't continue without it.

Each field lands on the same spot of every document. See [Field Placement](./Field-Placement) for all the field types.

![The Extract & Route step with Route each Document, Also extract and Signature Placement](/img/creating-an-e-signature-pipeline/step3-extract-route.png)

<details>
<summary>Optional: route, extract or append documents <small>2 min read</small></summary>

**Route each Document** sends documents that contain certain text to their own folder. For example, "West Region" goes to one folder and "East Region" to another.

1. Click **Add A Routing Field**.
2. For each value, type the text to match and click **Pick Folder**.

The first match wins. A document that matches nothing goes to the default destination folder from Step 5. Turn on **Required** only if that should count as an error instead.

**Also extract** reads values from each PDF, such as a customer code, a date, an email or an amount. You can use them in file names, signer lookup and routing. See [Field Extraction](./Field-Extraction).

**Append Documents** adds other documents, such as Terms & Conditions, to each one. Each can have its own signature fields.

</details>

## Step 4: Choose Who Signs {#step-4-signers-the-sign-step}

1. Under **Signers**, choose where the signer's email comes from:
   - **Type a fixed email and name**: the same person signs every document.
   - **From a Document field**: the pipeline uses a value it read from the document, such as an email address.
   - **Cloud connector** (Enterprise): the pipeline looks the signer up in one of your own systems, such as a database or an API. See [Cloud Connectors](./Cloud-Connectors).
2. Under **Sender identity**, type the name signers see as the sender. Use one they will recognize.
3. Below it, type the email address their replies go to.

![The Sign step with the three ways to choose a signer, and the sender identity below](/img/creating-an-e-signature-pipeline/step4-signers.png)

<details>
<summary>Optional: change what signers see <small>1 min read</small></summary>

### What Signers See (Optional)

- **Document name shown to signers** is the name in the request email. Leave it blank to use the delivered file name. It helps when the file name is only a code or an ID.
- **Message to signers** is a short note in the body of that email. Leave it blank for no message.

Under each box, click a field name to insert it, such as the document name or the pipeline name. It is filled in for each document.

![The Sign step with Document name shown to signers highlighted, above Message to signers](/img/creating-an-e-signature-pipeline/step4-signer-document-name.png)

</details>

## Step 5: Choose Where Signed Files Go {#step-5-destination--review-the-deliver-step}

1. Under **Default destination folder**, click **Pick Output Folder**. Signed PDFs go there unless a routing rule from Step 3 sends them elsewhere.
2. Under **File naming pattern**, build the name of each signed file. You can include extracted values, such as a customer code or a date.

   ![The Deliver step with the destination, the default folder and the file naming pattern](/img/creating-an-e-signature-pipeline/step5-destination-review.png)

3. Turn on **Upload audit trail alongside signed PDF** to file a separate PDF that documents the signing.
4. Turn on **Deliver as a single ZIP file** to get the signed PDF, and the audit trail if it is on, in one `.zip`.

   ![The Deliver step with the Deliver as a single ZIP file switch highlighted](/img/creating-an-e-signature-pipeline/step5-deliver-as-zip.png)

5. Under **Default notifications**, type who is emailed when a document is **Signed & delivered** and when one has **Failed**. At least one address is required for failures. To notify other people for one routing rule, see [Pipeline Notifications](./Pipeline-Notifications).
6. Check the **Summary**, then click **Create Pipeline**.

<span id="youre-live-"></span>

If the pipeline is **Active**, it now watches the library. Every PDF you drop there is read, sent for signature and filed, and you get an email if one fails.

## What's Next?

- [Pipeline Notifications](./Pipeline-Notifications): choose who is told about successes and failures, and change the completion email
- [Field Extraction](./Field-Extraction): read data from each document
- [Field Placement](./Field-Placement): place signature and form fields on the sample
- [Cloud Connectors](./Cloud-Connectors): look up signers in your own systems
