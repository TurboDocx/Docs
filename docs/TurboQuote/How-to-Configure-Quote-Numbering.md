---
title: How to Configure Quote Numbering
sidebar_position: 4
description: Set a custom quote number format for your organization in TurboQuote, including prefix, year, month, digit padding, starting number, and reset cadence.
keywords:
  - turboquote
  - quote numbering
  - quote number format
  - quote prefix
  - quote number reset
  - numbering settings
  - TurboDocx
---

# How to Configure Quote Numbering

Set how your organization's quote numbers look, where they start and when the count resets. The format applies to every new quote. Existing quotes keep their numbers.

<div className="dx-meta">

- **About 3 minutes**
- You need: the **Administrator** role

</div>

<span id="what-youll-accomplish"></span>

## Step 1: Open your organization Settings

Click your **avatar** at the bottom of the left menu, then click **Settings**.

![The avatar menu open with Settings highlighted](/img/quote-numbering/01-open-settings.png)

## Step 2: Open Quote numbering

In the settings menu, under **TurboQuote**, click **Quote numbering**.

![The settings menu with Quote numbering highlighted under TurboQuote](/img/quote-numbering/02-quote-numbering-link.png)

## Step 3: Build your number format

Under **Format**, fill in the parts you want:

| Part | What it does | Example |
|---|---|---|
| **Prefix** | Starts every number. Up to 12 characters | `Q` |
| **Separator** | Goes between the parts. Up to 4 characters | `-` |
| **Suffix** | Optional text at the end. Up to 12 characters | |
| **Year** | **None**, **2-digit** or **4-digit** | `26` or `2026` |
| **Include the month** | Adds the month as two digits | `07` |
| **Number digits** | Adds zeros so the count has at least this many digits | **5 digits** gives `00001` |

![The Format section highlighted, with prefix, separator, suffix, year, month and number digits](/img/quote-numbering/03-format-section.png)

## Step 4: Set the starting number and reset cadence

Under **Counting**:

1. In **Start number**, type the first number to use, such as `1`.
2. Under **Start again**, choose when the count goes back to your start number:
   - **Never**: it keeps going up.
   - **Every year**: it restarts each new year.
   - **Every month**: it restarts each new month.

![The Counting section highlighted, with the start number and Start again](/img/quote-numbering/04-numbering-section.png)

:::note
Your format must match the reset, or numbers would repeat. **Every year** needs the year. **Every month** needs both the year and the month. You can't save until they are there.
:::

## Step 5: Check the live preview

**Next number**, at the top of the page, shows the number your next quote will get, and the two after it. It changes as you type.

![The Next number section highlighted, showing the next quote number QT-2026-00001](/img/quote-numbering/05-live-preview.png)

## Step 6: Save your settings

Click **Save** in the bar at the bottom of the page. The bar appears once you have changed something.

![The Quote numbering page with the Save button highlighted](/img/quote-numbering/06-save.png)

The next quote anyone in your organization creates uses the new format.
