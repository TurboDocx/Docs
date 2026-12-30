---
title: How to Track Your Documents from the Dashboard
sidebar_label: Dashboard
sidebar_position: 2
description: Use the TurboDocx Dashboard to see which documents are waiting for signature, spot the ones that have stalled, and send a reminder.
keywords:
  - turbodocx dashboard
  - document dashboard
  - signature tracking
  - documents waiting for signature
  - stalled documents
  - send a reminder
  - signature progress
  - document status
  - e-signature dashboard
  - signing activity
  - signature funnel
  - time saved
  - document analytics
  - turbosign tracking
  - turboquote pipeline
  - recent deliverables
---

# How to Track Your Documents from the Dashboard

See which documents are still waiting for a signature, find the ones that have stalled, and remind the people who need to sign.

<span id="what-youll-learn"></span>

<div className="dx-meta">

- **About 3 minutes**
- You need: at least one document sent for signature

</div>

## Step 1: Open the Dashboard

In the left menu, click **Dashboard**. It is right below **Home**.

![The left menu with Dashboard highlighted](/img/dashboard/open_dashboard.png)

If you don't see it, the menu is showing your conversations with the [AI Assistant](./How-to-Use-the-AI-Assistant.md). Click **Browse** at the top of the menu first.

![The left menu showing conversations, with Browse highlighted at the top](/img/dashboard/browse_switch.png)

The Dashboard only ever shows your own organization's documents, so your numbers, names and places differ from these pictures.

![The Dashboard with the signing activity globe, the In flight panel and the signature flow](/img/dashboard/dashboard_overview.png)

## Step 2: Choose the Time Period {#step-2-choose-the-time-period}

Every number on the page covers one time period, so check it first.

1. In the top right corner, click the dropdown. It starts on **This Week**.

![The Dashboard header with the This Week time period dropdown highlighted](/img/dashboard/time_range.png)

2. Pick **This Week**, **This Month**, **Last 6 Months** or **This Year**. The whole page updates.

![The time period dropdown open, showing This Week, This Month, Last 6 Months and This Year](/img/dashboard/time_range_options.png)

## Step 3: Read the Signature Flow {#step-3-read-the-signature-flow}

The **Signature flow** panel, across the middle of the page, shows how far the documents you sent have got.

![The Signature flow panel highlighted, showing counts for Sent, Viewed and Signed](/img/dashboard/signature_flow.png)

| Stage | What it means |
|-------|---------------|
| **Sent** | You sent the document out. It is now with your signers. |
| **Viewed** | A signer opened it. The small percentage is the share of sent documents that got this far. |
| **Signed** | Everybody signed. The document is finished. |

On the right, **Typically signed in** tells you how long your documents usually take to come back.

- **A big gap between Sent and Viewed** usually means your emails are not reaching people.
- **A big gap between Viewed and Signed** means people open the document but don't finish.

A line such as `1 finishing up` under **Signed** means a document is being certified after the last signature. It is already signed, you don't need to do anything, and the line disappears on its own.

## Step 4: Find the Documents That Have Stalled {#step-4-find-the-documents-that-have-stalled}

The **In flight** panel, on the right, lists everything still waiting:

- **Awaiting signature**: sent, but not signed yet.
- **Viewed, not signed**: somebody opened it and then stopped. These are the best ones to remind.
- **Stalled over 72h**: nothing has happened for three days.

Below the numbers, **Needs a nudge** lists the documents that have been waiting the longest. A value like `4d` means four days.

![The Needs a nudge list highlighted inside the In flight panel](/img/dashboard/needs_a_nudge.png)

**If an email didn't arrive,** the document appears first, under **Can't reach the signer**, with the signer and what happened (for example `Pat Lee · Bounced`). Click the row to open **Fix signer email**, correct the address, and resend. See [How to Fix a Signer's Email Address](./TurboSign/Managing-Your-Signatures.md#how-to-fix-a-signers-email-address). These documents don't also appear in **Needs a nudge**, because a reminder would bounce too.

## Step 5: Send a Reminder {#step-5-send-a-reminder}

1. In the **Needs a nudge** list, click a document. Your **Signatures** list opens.
2. Find the document there and click **⋮** at the end of its row.
3. Click **Send Reminder**.

Everyone whose turn it is to sign gets a reminder email. People who already signed, and people later in the signing order, are not emailed.

You can send a reminder even if automatic reminders are off, or if the document has already had all of its automatic reminders. To resend the original email or void a document, see [Managing Your Signatures](./TurboSign/Managing-Your-Signatures.md).

:::note
If **Send Reminder** is greyed out, that document is not waiting on a signer any more. Usually everybody has signed and TurboDocx is finishing the document.
:::

## See Where Your Documents Are Being Signed {#step-6-see-where-your-documents-are-being-signed}

The **Signing activity** panel, at the top left, shows the places your documents were sent from and signed in. A line joins the sender to each signer on the same document.

Three buttons in its top right corner change the view:

![The three Signing activity buttons highlighted: globe, list and fullscreen](/img/dashboard/globe_controls.png)

| Button | What it does |
|--------|--------------|
| **Globe** | Shows the spinning globe. Drag it to turn it, and scroll to zoom. |
| **List** | Shows the same information as a list: each place, how many documents, and how they are doing. |
| **Fullscreen** | Opens the globe across the whole screen, with the list down the side. |

In fullscreen, click a place in the list and the globe turns to face it. To come back, press **Escape** or click the **x** in the top right.

![The signing activity globe in fullscreen, with the list of locations down the left side](/img/dashboard/globe_fullscreen.png)

![The Signing activity panel showing the list of locations, with the list button highlighted](/img/dashboard/locations_list.png)

:::note
Locations are accurate to roughly the nearest city. TurboDocx never shows a street address, and the underlying network addresses are never sent to your browser.
:::

## Optional: Switch to a Dark Dashboard {#optional-switch-to-a-dark-dashboard}

In the top right, click the **moon** button next to the time period. Click the same button, now a **sun**, to switch back. Only the Dashboard changes, and it remembers your choice.

![The Dashboard header with the dark theme moon button highlighted](/img/dashboard/theme_toggle.png)

![The Dashboard in its dark theme](/img/dashboard/dark_mode.png)

## What Else Is on the Dashboard {#what-else-is-on-the-dashboard}

Scroll down for more panels.

![The lower half of the Dashboard showing Deliverables, Time to generate, Return, Quoting and Recent deliverables](/img/dashboard/lower_panels.png)

| Panel | What it tells you |
|-------|-------------------|
| **Deliverables** | How many documents you generated in the period. |
| **Time to generate** | How long generating one usually takes. |
| **Return** | Roughly how much time and money you saved, compared with how long this work took before TurboDocx. Click **How this is calculated** to see the workings, and **Update Usage Metrics** to correct the assumptions it uses. |
| **Quoting** | Your TurboQuote pipeline: the value of your open quotes, how many quotes are active, how many you won, and your win rate. This panel only appears if your plan includes TurboQuote. |
| **Recent deliverables** | The documents you generated most recently, newest first. Click **View all** to see the rest. |

## Troubleshooting

### Why do the numbers look too low?

The Dashboard probably covers **This Week**, which is where it starts. Pick a longer period in the top right.

### Why does a panel say there is nothing to show?

It had no activity in the period you picked. Try a longer one, such as **This Year**.

### Why is the globe marked Sample?

Nobody has signed one of your documents in the period you picked. Until they do, **Signing activity** shows sample places so you can see how it works. They are not your data.

### Why do I see a list instead of the globe?

Your device can't draw the globe, which needs a reasonably modern graphics card, or the globe failed to load. The list has the same information.

### Why is the Quoting panel missing?

Your plan does not include TurboQuote. Contact your administrator if you think it should be there.

## What's Next

- [Managing Your Signatures](./TurboSign/Managing-Your-Signatures.md): resend, remind, void and download signed documents.
- [Setting up TurboSign](./TurboSign/Setting-up-TurboSign.md): send your first document for signature.
- [How to Create a Deliverable](./TurboDocx-Templating/How-to-Create-a-Deliverable.md): generate a document from one of your templates.
