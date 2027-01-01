---
title: How to Set Your Quote Sender Information
sidebar_position: 6
description: Set your organization's sender name, phone, and email so they appear as "Prepared by" on every TurboQuote quote.
keywords:
  - turboquote
  - sender information
  - sender name
  - sender email
  - prepared by
  - quote settings
  - quote template
  - TurboDocx
---

# How to Set Your Quote Sender Information

Set the name, phone and email your customers see under **"Prepared by"** on every quote. You do it once for the whole organization, and it applies no matter who creates or sends the quote.

<div className="dx-meta">

- **About 2 minutes**
- You need: the **Administrator** role

</div>

<span id="what-youll-accomplish"></span>

## Step 1: Open your organization Settings

1. Click your **avatar** at the bottom of the left menu.

   ![The home page with the avatar highlighted at the bottom of the left menu](/img/quote-sender-settings/01-user-avatar.png)

2. Click **Settings**.

   ![The avatar menu open with Settings highlighted](/img/quote-sender-settings/02-settings-menu-item.png)

## Step 2: Open Quote branding {#step-2-open-branding-and-formatting}

<span id="step-3-switch-to-the-turboquote-tab"></span>

In the settings menu, under **TurboQuote**, click **Quote branding**.

![The settings menu with Quote branding highlighted under TurboQuote](/img/quote-sender-settings/03-branding-and-formatting-link.png)

## Step 3: Fill in Prepared by {#step-4-fill-in-your-sender-information}

Under **Prepared by**, fill in:

- **Name**: the name customers see, such as your own or your team's.
- **Phone**: a contact number. This is optional.
- **Email**: the address customers' replies go to.

![The Prepared by section with the name, phone and email boxes highlighted](/img/quote-sender-settings/05-sender-information-fields.png)

:::warning
Set the **Email** under **Prepared by** before you send quotes from the API, an SDK or n8n. They have no mailbox of their own, so the email can only come from here. Without it, the quote shows the placeholder "Your Email" and customers' replies go to `no-reply@turbodocx.com`, where you never see them.
:::

## Step 4: Save your changes {#step-5-save-your-changes}

1. In the bar at the bottom of the page, click **Save**. The bar appears once you have changed something.

   ![The Save button highlighted in the bar at the bottom of the Quote branding page](/img/quote-sender-settings/06-save-sender-info.png)

2. Check **Prepared by** in the **Preview**. It is beside the form on wide screens and below it on smaller ones.

   ![The Preview with the new name, phone and email highlighted under Prepared by](/img/quote-sender-settings/07-saved-confirmation.png)

To see how TurboQuote chooses the sender, including for quotes from the API, see [Prepared By & Sender Identity](/docs/TurboQuote/Prepared-By-and-Sender-Identity).
