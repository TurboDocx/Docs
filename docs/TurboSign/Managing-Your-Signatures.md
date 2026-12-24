---
title: Managing Your Signatures
sidebar_position: 2
description: Learn how to track, manage, and troubleshoot your TurboSign signature requests after sending documents for signature.
keywords: 
  - turbosign management
  - signature tracking
  - resend signature email
  - void document
  - audit trail
  - signature status
  - document management
  - signature workflow
  - completed signatures
  - signature notifications
  - document recall
  - signature history
  - electronic signature tracking
  - signature dashboard
  - document status
  - free esignature
  - free electronic signature
  - document automation
  - digital signature management
  - online signature tracking
  - signature reminder
  - email bounced
  - fix signer email
  - email delivery status
  - electronic document workflow
  - paperless signing
  - signature analytics
  - document lifecycle management
  - automated signatures
  - signature compliance
  - digital workflow
  - e-signature platform
  - signature solution
---

# Managing Your Signatures

See who has signed, resend or fix a signing email, cancel a request, download the signed copy and check the audit trail. You do all of it from the **Signatures** list.

<div className="dx-meta">

- **About 1 minute for each task**
- You need: a document you have already [sent for signature](./Setting-up-TurboSign.md)

</div>

<span id="what-youll-learn"></span>

## Find an action {#quick-reference-common-actions}

1. In the left menu, under **TurboSign**, click **Signatures**.
2. On the document's row, click **⋮** in the **Actions** column.

| Action | What it does | When you can use it |
|--------|--------------|---------------------|
| **Fix signer email** | Corrects a signer's address and sends the request again | A signer's email didn't get through |
| **Void Document** | Cancels the signature request | Before everyone has signed |
| **Resend Email** | Sends the signing email again to the person whose turn it is | While someone still has to sign |
| **Send Reminder** | Sends a reminder to the person whose turn it is | While the document is **Under Review** |
| **Download PDF** | Downloads the signed document | Once the document is **Completed** |
| **Audit Trail** | Shows everything that happened to the document | Once the document is sent |

<span id="tracking-signature-progress--viewing-audit-trails"></span>

## Who gets the signed document? {#automatic-email-delivery}

Everyone. When the last person signs, TurboSign emails the signed document and its audit trail to:

- **All signers**
- **CC recipients**
- **You, the sender**, in a "Your document is fully signed" email, even if you weren't a signer or CC

Nobody gets the same document twice. If you're also a signer or CC, you receive one copy.

:::note
The sender doesn't get a copy of documents sent through [Bulk Signature Sending](./Bulk-Signature-Sending.md) or with an **API key**. Use [webhooks](./Webhooks.md) to be notified instead.
:::

<details>
<summary>Optional: turn off the sender's copy <small>1 min read</small></summary>

### Turn off the sender's copy

An organization admin can turn this email off for everyone in the organization:

1. Click your **account avatar** at the bottom of the left menu, then click **Settings**.
2. In the settings menu, click **Features and integrations**.
3. On the **Signatures** card, click **Configure E-Signature**.
4. Under **General**, scroll to **Sender Notifications** and clear **Email the sender when a document is fully signed**.

![The E-Signature Settings window with Email the sender when a document is fully signed highlighted under Sender Notifications](/img/turbosign/SenderNotificationsSetting.png)

The change saves immediately. Signers and CC recipients still get their copies. The setting is checked when a document is completed, so it also applies to documents already out for signature.

</details>

## Check Whether a Signer's Email Arrived

Look at the **Status** column. If a signer's email bounces, it shows **Email bounced** instead of **Under Review**. Hover over a signer's avatar to see their **Email delivery** state, when it changed and what to do next.

![A document with the status Email bounced highlighted, and the signer's hover card showing Email delivery: Bounced](/img/turbosign/EmailBouncedStatus.png)

| Delivery state | What it means | What to do |
|----------------|---------------|------------|
| **Sent** | We sent it and are waiting for their mail provider. | Nothing yet. |
| **Delivered** | Their mail provider accepted it. | If they can't find it, ask them to check spam or junk. |
| **Delayed** | Their mail provider is slow to accept it. We keep retrying. | Usually nothing. It often resolves on its own. |
| **Bounced** | The address doesn't exist or can't receive mail. | [Fix the signer's email](#how-to-fix-a-signers-email-address). |
| **Blocked** | The address bounced before, so we didn't send it. | [Fix the signer's email](#how-to-fix-a-signers-email-address). |
| **Marked as spam** | The signer reported the email as spam. | Check the address with the signer before sending again. |
| **Failed** | We couldn't send the email. | Click **⋮**, then **Resend Email**. |

To list only the documents with a problem, click the filter button in the search box, open **All statuses** and pick **Delivery problems**. You can combine it with other statuses, such as **Under review**.

:::note
**Delivered** doesn't mean read. The email may still have been filtered into spam or junk. TurboSign doesn't track opens.
:::

<details>
<summary>Optional: change who is told about a bounce <small>1 min read</small></summary>

### Get an email when a signer's email bounces

This is on by default. When a signer's email bounces or is blocked, the person who sent the document gets a "Your signing request didn't arrive" email. Its **Fix signer email** button opens the fix straight away.

An organization admin can turn it off for everyone:

1. Click your **account avatar** at the bottom of the left menu, then click **Settings**.
2. In the settings menu, click **Features and integrations**.
3. On the **Signatures** card, click **Configure E-Signature**.
4. Under **General**, scroll to **Sender Notifications** and clear **Email me when a signer's email bounces**.

</details>

## How to Fix a Signer's Email Address

Correct the address and send the request again in one go.

<span id="step-by-step-fixing-a-signers-email"></span>

1. In the **Signatures** list, find the document that shows **Email bounced**.
2. Click **⋮**, then **Fix signer email**.

   ![The document's menu open with Fix signer email highlighted](/img/turbosign/FixSignerEmailMenu.png)

3. In **New email**, type the correct address.
4. Click **Update And Resend**.

   ![The Fix signer email window with the old address crossed out, the new one typed in and Update And Resend highlighted](/img/turbosign/FixSignerEmailDialog.png)

The signer gets a new signing email straight away. Their old signing link stops working. The audit trail records **Signer email changed**, with who made the change and both addresses.

You can also start from the "Your signing request didn't arrive" email, or from the **Can't reach the signer** list on the [Dashboard](../Dashboard.md).

## How to Resend Signature Emails

Resend the signing email when the current signer can't find it. Only the person whose turn it is to sign can receive it.

<span id="step-by-step-resending-signature-emails"></span>

1. In the **Signatures** list, find the document and click **⋮**.
2. Click **Resend Email**.

   ![The document's menu open with Resend Email highlighted](/img/turbosign/ResendEmail.png)

3. Next to the signer's name, click **Resend Email**.

   ![The Resend Email window with the Resend Email button highlighted next to the current signer](/img/turbosign/ResendEmailHighlighted.png)

If the signer's address bounced, the window warns you that sending to it will bounce again. Click **Fix Email** instead.

To nudge someone who has the email but hasn't signed, click **⋮**, then **Send Reminder**.

## How to Void a Document

Voiding cancels a request you have already sent.

:::warning
You can't undo this. The document is no longer valid, and recipients get an email that includes your reason.
:::

<span id="step-by-step-voiding-a-document"></span>

1. In the **Signatures** list, find the document and click **⋮**.
2. Click **Void Document**.

   ![The document's menu open with Void Document highlighted](/img/turbosign/VoidDocument.png)

3. In **Reason for voiding**, say why you are cancelling it, in up to 190 characters. A reason is required.

   ![The Void Document window with the Reason for voiding box highlighted](/img/turbosign/VoidDialogReasonsForVoiding.png)

4. Click **Void Document**.

   ![The Void Document window with the Void Document button highlighted](/img/turbosign/ClickVoidDocument.png)

The document's status changes to **Voided**.

## How to Redownload Completed Documents

You can download the signed PDF again at any time.

<span id="step-by-step-redownloading-your-signed-document"></span>

1. In the **Signatures** list, find a document with the status **Completed** and click **⋮**.
2. Click **Download PDF**.

![The menu of a completed document open with Download PDF highlighted](/img/turbosign/DownloadPDF.png)

## How to View Audit Trails

The audit trail lists every action on a document, with its time, the person and security details.

<span id="step-by-step-accessing-audit-trails"></span>

1. In the **Signatures** list, find the document and click **⋮**. It can be completed or still in progress.
2. Click **Audit Trail**.

   ![The document's menu open with Audit Trail highlighted](/img/turbosign/AuditTrail.png)

3. Scroll through the timeline.

   ![The Audit Trail window showing when the document was sent and by whom](/img/turbosign/AuditTrailOverview.png)

**What people did.** These two events tell you how signing is going:

- **Document Viewed**: a recipient opened the document.

  ![The Document Viewed event highlighted, with the recipient's name, email and location](/img/turbosign/AuditTrailDocumentViewed.png)

- **Document Signed**: a recipient completed their signature.

  ![The Document Signed event highlighted, with the signer's name, email and location](/img/turbosign/AuditTrailDocumentSigned.png)

**What TurboSign did.** You may also see:

| Event | When it is recorded |
|-------|---------------------|
| **Document Sent** | The document first goes out for signature |
| **Email Notification Sent** | An email goes to a recipient |
| **Document Updated** | The document is modified or updated by a signature |
| **Document Digitally Signed by TurboSign** | TurboSign applies its digital signature |
| **Email bounced** | A signer's email didn't reach them, or wasn't sent because the address bounced before |
| **Email marked as spam** | The signer reported the signing email as spam |
| **Email failed to send** | The signing email couldn't be sent |
| **Signer email changed** | Someone corrected a signer's address. Shows who, which signer, and both addresses |

<details>
<summary>More detail: what each event records <small>2 min read</small></summary>

### What Each Event Records

Next to the time and the person, every event records where the action came from:

| Column | What it shows |
|--------|---------------|
| **Device** | The device or host the action came from |
| **Operating System** | The OS in use at the time of the action |
| **Timezone** | The actor's IANA timezone (for example, `America/New_York`) |
| **Language** | The actor's locale (for example, `en-US`) |
| **Application** | What made the request: a browser, an SDK, the n8n node or an HTTP client |

Where these values come from depends on how the action was done:

- **In the TurboDocx web app or on the signing page**: from the browser.
- **Through a TurboDocx SDK**: the SDK sends them with every request, so the real device, operating system, timezone and language are recorded. The application is `TurboDocx SDK <version>`.
- **Through the TurboDocx n8n node**: the same real details. The application is `TurboDocx n8n Node <version>`.
- **Through a raw API call** (curl, Postman, your own HTTP client): the **name of the HTTP library**, the action `API Request`, and `N/A` for the details TurboDocx can't know.

If you send documents automatically and need these columns filled in, use a [TurboDocx SDK](/docs/SDKs) or the n8n node.

</details>

### How do I download the audit trail? {#how-to-redownload-the-audit-trail}

The copy emailed to everyone lists what people did. For the full record, open **Audit Trail** and click **Download Audit Trail As JSON**.
