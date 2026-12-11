---
title: Pay-as-you-go for API documents
description: Keep API documents going past your plan's monthly limit, billed per document up to a spend cap you set. How to turn it on, what it costs, and the errors your integration can receive.
keywords:
  - pay-as-you-go
  - usage-based billing
  - api limits
  - spend cap
  - SpendCapReached
  - SignatureLimitExceeded
  - plan limit
---

# Pay-as-you-go for API documents

Every plan includes a number of signatures, quotes and generated documents each month. When your organization reaches that limit, the API refuses the next one. With pay-as-you-go turned on, documents sent with an **API key** keep going instead and are billed per document, up to a monthly spend cap you choose.

Pay-as-you-go only applies to API documents. The TurboDocx app itself still stops at your plan's limit.

![The Pay-as-you-go section of Settings > Billing and usage, turned on, with the spend cap used this period and the price tiers for each product](/img/pay-as-you-go/billing-page-pay-as-you-go.png)

## What is billed

A document is billed when it is sent with a live API key after your plan's monthly limit for that kind of document is used up. That covers the REST API, the [SDKs](../SDKs/index.md), the n8n node, the [MCP server](../Integrations/Claude-MCP.md) and integrations that connect with an API key, such as TurboSign for Salesforce.

| Product | Counts as one document | Billed when |
| :------ | :--------------------- | :---------- |
| Signatures | A document sent for signature | Every signer has signed. Never billed if it is voided, declined or expires. |
| Quotes | A quote sent to a customer | The customer accepts it. Never billed if it is declined or voided. A quote's own signature is not billed as well. |
| Generated documents | A document generated from a template | It is generated. |

Documents included in your plan are never billed and don't count toward the price tiers. Bulk sends, and quotes sent through the MCP server, keep your plan's limit.

## Prices

Prices go down as you send more paid documents in a billing period. Each document is priced by its rank in the period: the 73rd paid signature costs $0.25.

| Paid documents in the period | Price each |
| :--------------------------- | :--------- |
| 1 – 50 | $0.30 |
| 51 – 200 | $0.25 |
| 201 – 1,000 | $0.20 |
| 1,001 – 5,000 | $0.18 |
| 5,001 and up | $0.15 |

Signatures, quotes and generated documents each count on their own, and the count restarts every billing period. Click the **ⓘ** icon next to the price tiers to see the same table in the app.

![The How pricing works dialog: a step chart of the five price tiers and the rules for counting documents](/img/pay-as-you-go/how-pricing-works.png)

## Turn on pay-as-you-go

You need to be an admin of the organization.

1. Go to **Settings** > **Billing and usage**.
2. In the **Pay-as-you-go** section, turn on the switch.
3. Read the confirmation, which gives the price and the spend cap that applies, then click **Turn on**.

![The Turn on pay-as-you-go confirmation, with Cancel and Turn on buttons](/img/pay-as-you-go/turn-on-confirmation.png)

If your organization has no card on file, TurboDocx asks you to add one first. Click **Add a card**, enter it on Stripe's secure page, and you come back to **Billing and usage** with the card saved. Then turn the switch on again.

To turn pay-as-you-go off, turn off the switch. API documents past your plan's limit are refused again from then on.

:::note Don't see the Pay-as-you-go section?
It is only shown to admins. Organizations on a custom contract, and organizations managed through a TurboDocx partner, don't have it. Contact your partner or TurboDocx support.
:::

## Set a spend cap

The spend cap is the most pay-as-you-go can cost your organization in a billing period. It starts at $100.

1. In the **Pay-as-you-go** section, click **Edit cap**.
2. Enter the monthly amount in dollars, up to $10,000. Leave it empty to go back to the $100 default.
3. Click **Save cap**.

![The spend cap form, with the monthly amount in dollars and Save cap and Cancel buttons](/img/pay-as-you-go/edit-spend-cap.png)

When the next paid document would take the period's pay-as-you-go charges past the cap, the API refuses it with `SpendCapReached` until the next billing period, or until an admin raises the cap. Documents still included in your plan are not affected.

Admins and the billing contact get an email when pay-as-you-go is turned on, at the first paid document of each product, when the period's charges reach 50%, 80% and 100% of the cap, and when a failed payment pauses pay-as-you-go.

## How you are charged

Pay-as-you-go charges go on your organization's Stripe invoices, paid with the card on file:

- If the period's charges reach $50 before it ends, Stripe invoices them right away.
- Everything else is invoiced at the end of the billing period, on the same invoice as your plan if you have one.

The **Billing and usage** page shows what you have used this period, what was already charged and how much of the cap is used. The cap's meter also counts documents that were sent and are still waiting to be signed or accepted, since they will be billed when they complete.

### If a payment fails

If a pay-as-you-go invoice can't be paid, pay-as-you-go is paused. Documents past your plan's limit are refused again until the invoice is paid. Documents still included in your plan keep working.

![The Pay-as-you-go section while paused, with the message: Paused: your last invoice wasn't paid. Update your card to resume.](/img/pay-as-you-go/paused-unpaid-invoice.png)

Click **Change card** in the **Plan** section and update your card. TurboDocx pays the open invoice with it right away, and pay-as-you-go resumes as soon as the payment goes through.

## What your integration receives

A document that pay-as-you-go lets through returns the same success response as any other: nothing changes in your code. A refused document returns one of these errors. Every refusal carries the machine-readable reason in `type`, and some also repeat it as `code`, so branch on `type` (or on the SDKs' `code`) rather than on the message.

| Status | `type` | When | What to do |
| :----- | :----- | :--- | :--------- |
| `402` | `SpendCapReached` | Pay-as-you-go is on, and this document would take the period's charges past the spend cap. | Wait for the next billing period, or ask an admin to raise the cap. |
| `402` | `SignatureLimitExceeded` | The plan's signatures are used up and pay-as-you-go is off or paused. With `limitType: "api_key"`, the API key's monthly allowance is used up. | Ask an admin to turn on pay-as-you-go (or pay the open invoice if it is paused), or upgrade the plan. |
| `402` | `QuoteLimitExceeded` | The API key's monthly allowance of quotes is used up (`limitType: "api_key"`) and pay-as-you-go is off or paused. | As above. |
| `400` | `InsufficientnumQuotesSent` | The plan's quotes are used up and pay-as-you-go is off or paused. | As above. |
| `400` | `InsufficientnumGeneratedDeliverables` | The plan's generated documents are used up and pay-as-you-go is off or paused. | As above. |

A `SpendCapReached` response from a TurboSign send:

```json
{
  "message": "This organization reached its monthly spend cap for pay-as-you-go documents. An admin can raise it in Billing and usage.",
  "type": "SpendCapReached",
  "error": "This organization reached its monthly spend cap for pay-as-you-go documents. An admin can raise it in Billing and usage.",
  "code": "SpendCapReached",
  "data": { "capCents": 10000, "projectedCents": 10030 }
}
```

`data.capCents` is the cap, and `data.projectedCents` what the period's charges would have been with this document, both in US cents.

The SDKs raise these as their base error class (`TurboDocxError`, or `TurboDocxException` in Java and PHP) for a `402`, and as their validation error for a `400`, with `statusCode` and `code` set:

```typescript
import { TurboSign, TurboDocxError } from '@turbodocx/sdk';

try {
  await TurboSign.sendSignature(request);
} catch (error) {
  if (error instanceof TurboDocxError && error.code === 'SpendCapReached') {
    // Paid documents are stopped for this billing period: queue the send, or alert an admin
  } else if (error instanceof TurboDocxError && error.statusCode === 402) {
    // The plan's limit was reached and pay-as-you-go is off or paused
  } else {
    throw error;
  }
}
```

In n8n, set the TurboDocx node's **Settings** > **On Error** to continue. A refused item then carries `error`, `code` and `statusCode` in its output, so an **If** node can branch on `code` (for example `SpendCapReached`).
