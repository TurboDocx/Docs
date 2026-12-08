---
title: Quotes Signed After the Valid Until Date
sidebar_position: 8
description: What happens when a customer signs a TurboQuote after its Valid until date, how to mark a signed quote as accepted, and when you can void a late-signed quote.
keywords:
  - turboquote
  - quote signed late
  - signed after valid until
  - mark as accepted
  - accept a quote
  - quote expired but signed
  - void a quote
  - signature expiration
  - TurboDocx
---

# Quotes Signed After the Valid Until Date

A customer can sign a quote after its **Valid until** date. This guide explains what TurboQuote does when that happens, how to fix a quote that is signed but still shows as **Sent**, and when you can void a quote that was signed late.

## What You'll Accomplish

By the end of this guide, you will know how to:

- Tell when a quote was signed late
- Mark a signed quote that still shows as **Sent** as accepted
- Void a quote that was signed after its Valid until date
- Choose whether a signing link stops working at the Valid until date

## What happens when a customer signs late

When link expiration is off, the signing link keeps working after the **Valid until** date. If the customer signs, the quote becomes **Accepted**, and it shows a **Signed late** tag. Hover over the tag to see the signing date and the Valid until date.

A late-signed quote counts in **Won**, **Win rate** and **Monthly recurring**. The quote page adds a note with the signing date and a **Void quote** button, in case the prices no longer hold.

:::note
A quote the customer has signed is never shown as expired, and it is not counted as waiting to sign.
:::

## Mark a signed quote as accepted

Some quotes are signed but still show as **Sent**, for example a quote signed before this behavior shipped. In the quotes list they show **Sent** with a **Signed** label, and the quote page says the customer signed it.

1. Open the quote, or open the **⋯** menu on its row in the quotes list.
2. Click **Mark as accepted**.
3. The quote becomes **Accepted**, and it shows **Signed late** if it was signed after its Valid until date.

If someone already accepted the quote in another tab, you see a message that it was already accepted, and the page refreshes.

While a quote is signed but still **Sent**, **Void**, **Decline**, **Renew** and **Delete** are turned off. Mark it as accepted first. If its signed copy is still being sealed, wait for the seal to finish.

Developers can do the same with the API and SDKs: see [`acceptQuote`](../SDKs/quote.md#acceptquote).

## Void a quote that was signed late

You can void a quote only when it was signed after its Valid until date. A quote signed on time can't be voided.

1. Open the late-signed quote and click **Void quote**, or choose **Void** in the **⋯** menu.
2. Enter a reason. It is kept on the quote.
3. Confirm. The quote shows **Voided**, and the signed PDF stays on the quote. Your customer is not emailed.

## Choose whether the signing link expires

In the send dialog, open **Reminders & expiration**.

- **Expiration off:** the signing link keeps working after the Valid until date. If the customer signs late, the quote is still accepted and marked **Signed late**.
- **Expiration on:** the signing link stops working at the Valid until date, and the quote shows as expired. Renew it to send new dates.

New organizations start with expiration on for quotes. Your organization's existing choice does not change.
