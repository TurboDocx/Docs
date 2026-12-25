---
title: 'Prepared By & Sender Identity'
sidebar_position: 5
description: 'Configure TurboQuote sender identity: manage "Prepared by" name and email on quotes in the UI, API, SDKs, and n8n.'
keywords:
  - turboquote
  - prepared by
  - sender identity
  - quote template
  - sender email
  - sender name
  - api quote
  - preparedBy
  - TurboDocx
---

# "Prepared By" & Sender Identity

Every quote shows a **"Prepared by"** block: a name and email that tells your customer who the
quote is from. They come from your quote template, or from the person who created the quote.

## Where "Prepared by" comes from

TurboQuote resolves the "Prepared by" name and email in this order:

1. **Your organization's quote template.** If the template has a **Sender Name** and **Sender
   Email** configured, those are used on every quote. This is the recommended setup, because it
   keeps every quote consistent regardless of who created it.
2. **The quote's creator.** If the template has no sender fields set, the quote falls back to the
   name and email of the person (or integration) that created the quote.

The name and email always come from the **same source**, so they can never disagree. The person
downloading or sending the quote never changes what the customer sees.

:::note Set it once on your quote template
Configure a **Sender Name**, **Sender Email**, and optional **Sender Phone** on your organization's
quote template. These appear as the "Prepared by" block on every quote and give you one consistent,
branded sender identity across your whole team. See
[How to Set Your Quote Sender Information](/docs/TurboQuote/How-to-Set-Your-Quote-Sender-Information)
for the step-by-step walkthrough.
:::

## Quotes created through the API, SDKs, or n8n

<span id="reading-the-resolved-identity-in-code"></span>

An API key has no mailbox, so set a sender name and email on your quote template first. Without a name, customers see the name of your API key. Without an email, replies go to `no-reply@turbodocx.com`. See [Prepared By in the TurboQuote API](./API-Prepared-By.md) for what customers see and how to read the sender in code.
