---
title: Pipeline Notifications
sidebar_position: 3
description: Choose who is notified when a pipeline run succeeds or fails, set per-store recipients, customize the completion email, and add a note to failure emails.
keywords:
  - pipeline notifications
  - signed and delivered email
  - failure alert recipients
  - per-store notifications
  - notification distribution list
  - customize completion email
  - completion email subject
  - attach signed document zip
  - routing store notifications
  - pipeline email recipients
  - cc salesperson on signed document email
  - failure email note
---

# Pipeline Notifications

Every pipeline run ends in one of two ways: the document is signed and delivered, or it fails somewhere along the way. This page shows how to control who hears about each outcome, how to send different teams different alerts, and how to customize the "signed and delivered" email your recipients receive.

<br/>

:::info Enterprise feature
Pipelines are an **Enterprise** feature. If you don't see the option to create one, **[Contact us](https://www.turbodocx.com/contact)** to enable it for your organization.
:::

<br/>

You set **default notifications** on the **Destination** step (labeled **Deliver** in the wizard's progress rail), and **per-store overrides** on the **Extract & Route** step. If you haven't built a pipeline yet, start with **[Creating an E-Signature Pipeline](./Creating-an-E-Signature-Pipeline.md)** and come back here to fine-tune the alerts.

<br/>

## Default Notifications

The **Default notifications** section defines two recipient lists that apply to every document the pipeline handles:

1. **Signed & delivered**: who gets an email once a document is signed and filed in its destination. This list is optional. Leave it empty if nobody needs a success confirmation.
2. **Failed**: who gets an alert when a document can't be processed. At least one address is required here, so a failure always reaches someone.

Type an address into either box and press **Enter** to add it. Each address becomes a removable chip, so you can build a small distribution list for each outcome.

![The Default notifications section highlighted, with the Signed and delivered and Failed recipient lists](/img/pipeline-notifications/default-notifications.png)

<br/>

:::tip Send failures to a monitored inbox
Point the **Failed** list at a shared inbox or ticket queue your team actually watches, not a single person's mailbox. That way an alert is never missed because someone is out of office.
:::

<br/>

## Customize the Completion Email

By default, the "signed and delivered" email uses a standard subject and body. To tailor it, click **Customize the email** under the Signed & delivered list.

You can set:

- **Subject line**: the subject recipients see. Leave it blank to use the default.
- **Message**: a short note shown above the run details. Leave it blank to use the default.
- **Attach the signed document and audit trail (ZIP)**: turn this on to attach the signed PDF and its audit trail to the email as a single ZIP file.

To drop live values into the subject or message, use the **Insert a field** chips below each box. Available fields include the pipeline name, the signed file name, and the run ID, so a subject like `Your signed agreement is ready: {pipelineName}` fills in automatically for each run.

![The completion email customizer highlighted, showing the subject line, message, insert-field chips, and the attach-as-ZIP toggle](/img/pipeline-notifications/completion-email-customizer.png)

<br/>

:::note Large attachments
If the ZIP is too large to attach (over about 7 MB), the completion email includes a download link to the ZIP instead. The link works for 28 days. The signed document always lands in its destination folder regardless of the email.
:::

<br/>

## Add a Note to Failure Emails

You can add a short note of your own to every failure email the pipeline sends, for example what the recipient should do next. Under the **Failed** list, click **Add a note to the email** and type it in **Note for failure emails**.

- The note appears under **Note from your administrator**, above the error details, in every failure email for this pipeline.
- It is sent as plain text, as typed. Line breaks are kept. Insert-field chips are not available here.
- The limit is 1,000 characters. A longer paste is cut to the limit and the wizard tells you.
- Clear the box to stop adding a note.

Once a note is saved, the button reads **Edit failure note**.

<br/>

## CC Someone Different on Each Document

The Signed & delivered list is the same for every document. To copy a person who changes from one document to the next, such as the salesperson on an order, use **CC on this email (from a field)** under that list. Pick the field that holds their email address, and each run copies whoever that document names.

![The CC on this email setting highlighted under the Signed and delivered list, set to a field from the cloud connector](/img/pipeline-notifications/cc-from-field.png)

You can use two kinds of fields:

- **Read from the Document**: a field you extract from the PDF. See **[Field Extraction](./Field-Extraction)**.
- **Cloud connector**: a field your connector returns along with the signer. See **[Return Extra Fields](./Cloud-Connectors#return-extra-fields)**.

What to expect:

- Everyone on the email can see the CC address.
- If the field is empty or isn't an email address, the email still goes to your Signed & delivered recipients, without the CC.
- The CC needs at least one **Signed & delivered** recipient. With none, no email is sent, so nobody is copied.
- The CC gets the same email as your recipients, including the ZIP if you attach it.
- The Signed & delivered email and the [bounce alert](#when-a-signing-email-bounces) use the CC. Signing requests and failure alerts don't.

:::caution Fields read from the Document
An address read from the Document is chosen by whoever wrote it, and that person's copy can include the signed file. If outside parties write your documents, use a Cloud connector field instead.
:::

<br/>

### When a Signing Email Bounces

If a signer's address is wrong or can't receive mail while the document is still waiting to be signed, TurboDocx emails that store's **Signed & delivered** recipients, with the CC person copied.

- This needs a CC field set for the store. If the address in that field is blank or invalid, the recipients are still told.
- You get one alert per signer and address. If someone corrects the address and the new one bounces too, you're alerted again.
- If your organization has turned off sender bounce alerts, none are sent.

![The bounce alert email, naming the document, the signer and the address that failed, with a Fix signer email link](/img/pipeline-notifications/bounced-email-alert.png)

To fix it, open the document from the link in the email and correct the signer's email address. This sends the request again. You need TurboDocx access to do this.

Some mail servers accept a message and then silently drop it, so not every bad address can be caught.

<br/>

## Per-Store Notifications

If your pipeline uses routing rules on the **Extract & Route** step, each routing rule is a "store" (for example, one region or one business unit). You can give any store its own recipients instead of the pipeline defaults.

Each routing rule has a **Notify** chip. It reads **Default** when the store uses the pipeline's default notifications, and **Custom** once you override it.

![A routing rule with its Notify chip highlighted in the Extract and Route step](/img/pipeline-notifications/route-notify-chip.png)

<br/>

Click the **Notify** chip to open the **Store notifications** panel for that store. For both **Signed & delivered** and **Failed**, choose:

- **Use pipeline default**: this store inherits the recipients you set in Default notifications.
- **Custom recipients**: only the addresses you enter here are notified for this store.

Under **Signed & delivered** you can also set the CC for that store: use the pipeline default, choose **No CC**, or pick a different field.

Enter each address and press **Enter**, then click **Save**. If you leave a custom **Failed** list empty, that store falls back to the default failure recipients, so failures always reach someone.

![The Store notifications panel with the Custom recipients option highlighted for the Signed and delivered outcome](/img/pipeline-notifications/store-notifications-drawer.png)

<br/>

:::tip Route alerts to the team that owns the work
Per-store notifications are useful when different regions, branches, or departments each manage their own documents. Send each store's alerts to the people who actually act on them, and keep the pipeline defaults for everything else.
:::

<br/>

## What's Next?

- **[Creating an E-Signature Pipeline](./Creating-an-E-Signature-Pipeline.md)**: build the pipeline these notifications belong to.
- **[Field Extraction](./Field-Extraction.md)**: define the routing fields that create per-store rules.
- **[Cloud Connectors](./Cloud-Connectors.md)**: resolve signers from your own internal systems.
