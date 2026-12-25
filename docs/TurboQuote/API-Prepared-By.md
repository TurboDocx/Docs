---
title: Prepared By in the TurboQuote API
sidebar_position: 9
description: "Which name and email customers see on quotes created with an API key, and how to read the resolved preparedBy identity from the TurboQuote API and SDKs."
keywords:
  - preparedBy
  - api quote sender
  - turboquote api
  - quote sender email
  - no-reply sender
  - api key name
---

# Prepared By in the TurboQuote API

A quote made with an API key shows the sender name and email set on your quote template. Without them, it shows the key's name and no email, so set both on the template before you create quotes from code. For how the app picks the name, see ["Prepared By" & Sender Identity](./Prepared-By-and-Sender-Identity.md).

## Quotes created through the API, SDKs, or n8n

When a quote is created by an **API key**, whether directly via the API, through one of the
[SDKs](../SDKs/index.md), or from an n8n workflow, there is an important difference: **an API key
has no mailbox of its own.**

- The **"Prepared by" name** is the sender name on your **quote template**. If the template has none,
  it is the **name of the API key** (e.g. "Acme Billing Integration"), never a generic placeholder
  such as "API Service User".
- The **"Prepared by" email** can only come from your **quote template**, because the API key has
  no email address to fall back to.

:::note There is no per-request sender field on a quote
Unlike TurboSign, where you can pass `senderEmail` on each signature request, the TurboQuote API has **no `senderEmail` field** on create, update, or send. The sender is always
resolved server-side from your organization's quote template (Quote Settings). This is the one
place to change it.
:::

Because of this, **set a sender email on your quote template before you create quotes with an API
key.** If the template has no sender email, the request still succeeds, but your customer sees a
generic sender:

| Where | What the customer sees |
| :--- | :--- |
| "Prepared by" on the quote PDF | The template's sender name, or the name of your API key if it has none, and the placeholder "Your Email" |
| Signature request email | The same name, with `no-reply@turbodocx.com` as the reply-to address, so replies do not reach you |

This applies to all four operations that use the sender:

| Operation | Endpoint |
| :--- | :--- |
| Create a quote | `POST /v1/quotes` |
| Duplicate a quote | `POST /v1/quotes/:id/duplicate` |
| Send a quote | `POST /v1/quotes/:id/send` and `POST /v1/quotes/:id/send-with-deliverable` |
| Handle an expired sent quote | `POST /v1/quotes/:id/handle-expired-sent` |

Because nothing is rejected, no error warns you about a missing sender. To check, fetch the quote and
look for `preparedBy.email` (see [below](#reading-the-resolved-identity-in-code)) before you send it.

:::note Duplicating attributes the copy to whoever duplicated it
When you duplicate a quote, the copy is attributed to **the caller who ran the duplicate**, not to
the original quote's creator. Duplicating with an API key therefore produces a quote whose
"Prepared by" resolves through that API key (and your template), not through the original author.
:::

:::note This only applies to API-key callers
Quotes you create in the **TurboDocx web app** use your own name and email when the template has no
sender fields. The generic sender above appears only for API keys, which have no mailbox to fall
back to.
:::

## Reading the resolved identity in code

When you fetch a **single quote** with `GET /v1/quotes/:id`, the resolved "Prepared by" identity is
returned as a **`preparedBy`** object alongside the quote:

```json
{
  "data": {
    "result": { "id": "…", "name": "Acme Q3 Proposal", "…": "…" },
    "preparedBy": { "name": "Acme Billing Integration", "email": "billing@acme.com" }
  }
}
```

Each SDK's `getQuote` folds `preparedBy` onto the returned quote for you (see the
[SDK guides](../SDKs/index.md)). Both fields are optional, `email` may be absent for an
API-created quote whose template has no sender email, so render a placeholder for a missing value.

:::warning `preparedBy` is only on the single-quote fetch
`preparedBy` is returned by **`GET /v1/quotes/:id` only**. It is **not** included on
`POST /v1/quotes` (create), `POST /v1/quotes/:id/duplicate`, or `GET /v1/quotes` (list). If you
create a quote and need the resolved identity for display, fetch the quote by ID afterwards.
:::

**Prefer `preparedBy` over the quote's `creator` field for any customer-facing display.** The
`creator` is the raw authorship row for the quote, which for an API-created quote is the synthetic
service account backing the API key, `preparedBy` is the resolved, customer-safe identity.
