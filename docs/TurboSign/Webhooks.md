---
title: Webhooks
sidebar_position: 6
description: "Get TurboDocx events in your own app: signatures, quotes, documents, templates, pipelines and more. Set up a webhook, verify it, choose payload v1 or v2, and handle retries."
keywords:
  - turbodocx webhooks
  - webhook configuration
  - signature webhooks
  - quote webhooks
  - document generated webhook
  - webhook events
  - document sent webhook
  - recipient signed webhook
  - document completion webhook
  - finalization failed webhook
  - webhook payload version
  - upgrade webhook to v2
  - webhook security
  - webhook signature verification
  - hmac signature
  - webhook endpoints
  - webhook payload
  - webhook retry logic
  - webhook delivery log
  - webhook troubleshooting
  - webhook secret key
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Webhooks

A webhook tells your app when something happens in TurboDocx, so you don't have to keep asking. A document is signed, a customer accepts a quote or a pipeline run fails, and TurboDocx sends an HTTPS request with the details to an address you choose.

<div className="dx-meta">

- **Time:** about 5 minutes
- **You need:** the administrator role, and an HTTPS address that can receive requests

</div>

![Diagram comparing webhooks, which push new data to your app, with APIs, which your app has to ask for data](/img/webhooks/webhook-schema.png)

You can have as many webhooks as you need, each with its own events, up to 10 addresses, its own signing secret and its own delivery log.

:::note
**Already have a webhook?** It keeps sending exactly what it sends today. See [Payload versions](#payload-versions) for what v2 changes and how to move when you're ready.
:::

## Set up a webhook {#configuration}

<span id="setting-up-webhooks"></span>

### 1. Open Webhooks

1. Click your avatar at the bottom of the left sidebar, then click **Settings**.
2. Under **Developers**, click **Webhooks**.
3. Click **Add webhook**.

![The Webhooks page in Settings, with the Webhooks menu item and the Add webhook button highlighted](/img/webhooks/webhooks-list.png)

### 2. Fill in the webhook

![The Add webhook form with a name, endpoints, the payload version and the list of events](/img/webhooks/add-webhook.png)

- **Name:** anything that tells you what it's for. Use `signature` if a TurboDocx SDK or the n8n trigger manages this webhook: they look for that name.
- **Endpoints:** up to 10 addresses. Each gets every event you pick.
  - They must use HTTPS. Plain `http://` is refused, even for testing.
  - They must be reachable from the internet. `localhost`, `10.x.x.x`, `192.168.x.x` and other private addresses are refused. To test on your own machine, use an HTTPS tunnel such as ngrok or Cloudflare Tunnel.
- **Payload version:** keep **v2** for new code. Pick **v1** if n8n reads this webhook. See [Payload versions](#payload-versions).
- **Events:** pick only what you need. [Webhook events](/docs/API/webhook-events) lists them all with example data.

### 3. Save and copy the secret

Save the webhook, then copy the **signing secret**. Your app uses it to [check that a request really came from TurboDocx](#signature-verification).

![A new webhook with its signing secret shown once, next to the Copy and Regenerate buttons](/img/webhooks/webhook-secret.png)

:::warning
The full secret is shown only once. If you lose it, click **Regenerate**. The old secret stops working at once.
:::

### 4. Send a test event

Click **Send a test event** and look at the result in the **Delivery log**. See [Testing webhooks](#testing-webhooks).

## Payload versions

Each webhook sends one of two formats. The events and the values are the same. Only the spelling of the names changes.

| | v1 | v2 (recommended) |
| --- | --- | --- |
| **Who has it** | Every webhook created before versions existed, and webhooks created through the API without choosing | New webhooks added in the app, except one named `signature` |
| **Field names** | `event_id`, `created_at`, `document_id` | `eventId`, `createdAt`, `documentId` |
| **Event names** | `signature.document.recipient_signed` | `signature.document.recipientSigned` |
| **`version`** | `"1.0"` | `"2.0"` |
| **In the API** | `"legacyFormat": true` | `"legacyFormat": false` |

The same event in both:

<Tabs groupId="payload-version">
<TabItem value="v1" label="v1" default>

```json
{
  "event": "signature.document.recipient_signed",
  "event_id": "evt_4b0d3e2c6f7a8b9c0d1e2f3a4b5c6d7e",
  "created_at": "2026-12-01T11:40:05.200Z",
  "version": "1.0",
  "data": {
    "document_id": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "recipient_email": "signer@example.com",
    "is_final_signer": false
  }
}
```

</TabItem>
<TabItem value="v2" label="v2">

```json
{
  "event": "signature.document.recipientSigned",
  "eventId": "evt_4b0d3e2c6f7a8b9c0d1e2f3a4b5c6d7e",
  "createdAt": "2026-12-01T11:40:05.200Z",
  "version": "2.0",
  "data": {
    "documentId": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "recipientEmail": "signer@example.com",
    "isFinalSigner": false
  }
}
```

</TabItem>
</Tabs>

**Most event names are the same in both.** Of the first eight signature events, only three change: `recipient_signed`, `finalization_failed` and `email_bounced`. The headers, the signing secret and the way you verify a request don't change.

### Upgrade from v1 to v2

v1 keeps working, and nothing changes until you upgrade. A webhook on v1 shows a notice with an **Upgrade to v2** button.

1. **Update your code first**, so it reads both formats. Check `version`, then read `eventId` or `event_id`, and `documentId` or `document_id`.
2. In **Settings > Webhooks**, open the webhook and click **Upgrade to v2**.

   ![A webhook on v1, with the Upgrade to v2 button in the notice highlighted](/img/webhooks/payload-version.png)

3. Read what changes, then click **Upgrade to v2** again.

   ![The upgrade confirmation, listing the names that change, with the Upgrade to v2 button highlighted](/img/webhooks/upgrade-to-v2.png)

4. Click **Send a test event** and check that your app reads it.

Every event of this webhook changes at once, for all its endpoints. Something wrong? Click **Switch back to v1**. A delivery that is still being retried, or that you send again, keeps the format it was first sent in.

:::note
Stay on v1 if the n8n trigger reads this webhook and your node doesn't mention v2 support, or if your code reads snake_case names from a TurboDocx SDK example.
:::

From code, send `"legacyFormat": false` to [Update Webhook](/docs/API/update-webhook).

## Manage a webhook {#managing-webhook-configuration}

Open a webhook to change its name, endpoints or events. From its page or its menu in the list you can also:

- **Pause** it. Nothing is sent while it's paused, and events from that time aren't sent later.
- **Regenerate** its secret. <span id="webhook-secret-management"></span>Update your app right away: requests signed with the new secret fail your check until you do.
- **Delete** it, with its secret and its delivery log.

### Delivery log {#viewing-delivery-history}

The **Delivery log** tab shows what was sent, to which webhook, and how your app answered. Search by event, document, event ID or endpoint.

![The delivery log with a delivery that is being retried and four that were delivered](/img/webhooks/delivery-log.png)

Open a row to see the payload exactly as sent and the last response. Click **Send again** to send the same payload to the same endpoint.

![Delivery details with the payload, the last response and the Send again button highlighted](/img/webhooks/delivery-details.png)

## Webhook Events

TurboDocx has **83 events** across signatures, quotes, documents, templates, the knowledge base, pipelines, integrations, your organization and webhooks themselves. [Webhook events](/docs/API/webhook-events) lists every one with its fields.

Some to start with:

| To know when | Subscribe to (v2 name) |
| ------------ | ---------------------- |
| Everyone signed and the PDF is ready | `signature.document.completed` |
| A signer's email didn't arrive | `signature.recipient.emailBounced`, `signature.recipient.emailFailed` |
| A customer accepted a quote | `quote.accepted` |
| A document was generated from a template | `document.generated` |
| A pipeline run failed | `pipeline.run.failed` |
| One of your webhooks stopped being delivered | `webhook.deliveryFailed`, on another webhook |

### Signature events in detail

The rest of this section covers the main signature events. **The examples show v1.** On v2 the same fields are in camelCase.

| Event | Fires when |
| ----- | ---------- |
| `signature.document.sent` | The document is dispatched to recipients |
| `signature.document.viewed` | A recipient opens the document for the first time |
| `signature.document.recipient_signed` | Any individual signer completes their signature (fires once **per signer**) |
| `signature.document.signed` | A signer signs but the document is **not yet complete** (document-level partial progress) |
| `signature.document.completed` | All recipients have signed and the signed PDF is finalized |
| `signature.document.finalization_failed` | The signed PDF couldn't be sealed; the document is **not** completed |
| `signature.document.voided` | The document is voided or cancelled |
| `signature.recipient.email_bounced` | A signer's signing email bounced, was blocked, or was reported as spam |

### How the signing events fit together

`recipient_signed`, `signed`, and `completed` are easy to confuse. The key distinction:

- **`recipient_signed`** is the **per-person** event. It fires **once for every individual signer**, including the last one, and carries the signer's identity (`recipient_id`, `recipient_email`, `recipient_name`) plus **`is_final_signer`** (true only on the last signature) and `remaining_signers`.
- **`signed`** is a **document-level partial-progress** event. It fires **only when a signer signs and the document is not yet complete** — it carries no `is_final_signer` and does not identify a specific recipient's final state the way `recipient_signed` does.

On each signature, `recipient_signed` **always** fires first. Then exactly one of the following fires:

- **`completed`** — if that was the final signature and finalization succeeded (or **`finalization_failed`** if finalization failed), **or**
- **`signed`** — if signers still remain.

Two consequences worth internalizing:

- **`signed` never fires on the final signature.** Use `completed` (or `recipient_signed` with `is_final_signer: true`) to detect "the whole document is done" — not `signed`.
- **A single-signer document never emits `signed` at all.** It emits `recipient_signed` (`is_final_signer: true`) followed immediately by `completed`.

```text
Recipient signs
   │
   ├─ signature.document.recipient_signed   (always — one per signer)
   │
   └─ more signers remaining?
        ├─ yes → signature.document.signed              (partial progress)
        └─ no  → signature.document.completed           (finalized OK)
                 or signature.document.finalization_failed  (finalization failed)
```

### Signature Document Sent

Triggered once the document is dispatched to recipients (after signature-request emails go out).

**Event Name**: `signature.document.sent`

**Payload Example**:

```json
{
  "event": "signature.document.sent",
  "event_id": "evt_2f8b1c0a4d5e4f6a8b9c0d1e2f3a4b5c",
  "created_at": "2025-08-26T11:30:00.100Z",
  "version": "1.0",
  "data": {
    "document_id": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "title": "Statement of Work Example",
    "status": "under_review",
    "sent_at": "2025-08-26T11:30:00.090Z"
  }
}
```

### Signature Document Viewed

Triggered the first time a recipient opens and consents to view the document.

**Event Name**: `signature.document.viewed`

**Payload Example**:

```json
{
  "event": "signature.document.viewed",
  "event_id": "evt_3a9c2d1b5e6f7a8b9c0d1e2f3a4b5c6d",
  "created_at": "2025-08-26T11:35:12.500Z",
  "version": "1.0",
  "data": {
    "document_id": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "title": "Statement of Work Example",
    "recipient_id": "b1e2c3d4-5678-4abc-9def-0123456789ab",
    "recipient_email": "signer@example.com",
    "viewed_at": "2025-08-26T11:35:12.480Z"
  }
}
```

### Signature Document Recipient Signed

Triggered for **every individual signer** (including the final one). This is the per-person event — use it for per-recipient notifications. Inspect `is_final_signer` to tell whether this was the last signature.

**Event Name**: `signature.document.recipient_signed`

**Payload Example**:

```json
{
  "event": "signature.document.recipient_signed",
  "event_id": "evt_4b0d3e2c6f7a8b9c0d1e2f3a4b5c6d7e",
  "created_at": "2025-08-26T11:40:05.200Z",
  "version": "1.0",
  "data": {
    "document_id": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "title": "Statement of Work Example",
    "recipient_id": "b1e2c3d4-5678-4abc-9def-0123456789ab",
    "recipient_email": "signer@example.com",
    "recipient_name": "Jordan Signer",
    "signed_at": "2025-08-26T11:40:05.180Z",
    "remaining_signers": 1,
    "is_final_signer": false
  }
}
```

### Signature Document Signed (Partial Progress)

Triggered when a signer signs but the document is **not yet complete**. This is a document-level progress event — it does **not** fire on the final signature (that path emits `completed` instead). See [How the signing events fit together](#how-the-signing-events-fit-together).

**Event Name**: `signature.document.signed`

**Payload Example**:

```json
{
  "event": "signature.document.signed",
  "event_id": "evt_5c1e4f3d7a8b9c0d1e2f3a4b5c6d7e8f",
  "created_at": "2025-08-26T11:40:05.400Z",
  "version": "1.0",
  "data": {
    "document_id": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "title": "Statement of Work Example",
    "recipient_id": "b1e2c3d4-5678-4abc-9def-0123456789ab",
    "recipient_email": "signer@example.com",
    "signed_at": "2025-08-26T11:40:05.180Z",
    "remaining_signers": 1
  }
}
```

### Signature Document Completed

Triggered when all required signers have successfully signed a document and the signed PDF has been finalized.

**Event Name**: `signature.document.completed`

**Payload Example**:

```json
{
  "event": "signature.document.completed",
  "event_id": "evt_01daa4ba531c42938f861c5a9ce9a5f2",
  "created_at": "2025-08-26T11:44:30.305Z",
  "version": "1.0",
  "data": {
    "document_id": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "title": "Document Name",
    "status": "completed",
    "status_enum": "SignatureDocumentStatus.COMPLETED",
    "completed_at": "2025-08-26T11:44:30.299Z",
    "document_hash": "f516c4b9de36a5c9a999ba87abbc93078fdd0c9f6b855590d883d8bfb143308f"
  }
}
```

### Signature Document Finalization Failed

Triggered when all signers have signed but the signed PDF fails to finalize (for example, a certificate error). The document is **not** marked Completed — treat this as a failure path that needs attention.

**Event Name**: `signature.document.finalization_failed`

**Payload Example**:

```json
{
  "event": "signature.document.finalization_failed",
  "event_id": "evt_6d2f5a4e8b9c0d1e2f3a4b5c6d7e8f90",
  "created_at": "2025-08-26T11:44:31.000Z",
  "version": "1.0",
  "data": {
    "document_id": "2dea093d-c38f-4898-b440-43dd9a14cd9d",
    "title": "Statement of Work Example",
    "status": "finalization_failed",
    "failed_at": "2025-08-26T11:44:30.980Z",
    "failure_step": "document_finalization"
  }
}
```

### Signature Document Voided

Triggered when a document is voided or cancelled, including when the quote it belongs to is voided or declined.

**Event Name**: `signature.document.voided`

**Payload Example**:

```json
{
  "event": "signature.document.voided",
  "event_id": "evt_c825f202658b41ea932871ba13cc52a5",
  "created_at": "2025-08-26T11:42:03.622Z",
  "version": "1.0",
  "data": {
    "document_id": "9eee553b-28b6-4b43-b52b-4ef9957cc503",
    "title": "Statement of Work Example Draft",
    "status": "voided",
    "status_enum": "SignatureDocumentStatus.VOIDED",
    "voided_at": "2025-08-26T11:42:03.582Z",
    "void_reason": "signature not required",
    "document_hash": "b19151b93aed4f8cbcf060030a338dd414c249914eb8d2591c72390a0fa1b754"
  }
}
```

### Signature Recipient Email Bounced

Triggered when a signing email doesn't reach a signer, while the document is still out for signature. Use it to alert your team or correct the address in your own system.

**Event Name**: `signature.recipient.email_bounced`

It fires when:

- the signer's mail provider rejected the email (`delivery_status: "bounced"`),
- TurboSign didn't send it because the address bounced before (`delivery_status: "blocked"`), or
- the signer reported the email as spam (`delivery_status: "complained"`).

**Payload Example**:

```json
{
  "event": "signature.recipient.email_bounced",
  "event_id": "evt_5b0d8f7c1e2a4c6b9d3f0a1e2b3c4d5e",
  "created_at": "2025-08-26T12:05:41.118Z",
  "version": "1.0",
  "data": {
    "document_id": "9eee553b-28b6-4b43-b52b-4ef9957cc503",
    "title": "Statement of Work Example Draft",
    "recipient_id": "4c1f7e2a-8b3d-4e5f-9a6b-0c1d2e3f4a5b",
    "recipient_email": "jordan.diaz@example.com",
    "recipient_name": "Jordan Diaz",
    "delivery_status": "bounced",
    "reason": "address_not_found"
  }
}
```

`reason` is one of:

| `reason` | Meaning |
| -------- | ------- |
| `address_not_found` | The address doesn't exist |
| `mailbox_unavailable` | The receiving mail server permanently refused the email for another reason (for example, the mailbox is disabled) |
| `previously_bounced` | Mail to this address bounced before, so TurboSign didn't send it |
| `spam_report` | The signer reported the email as spam |

To fix the address, open the document in TurboSign and use **Fix signer email**. The signer gets a new signing link, and their old link stops working.

### Payload Fields

Every event shares the top-level fields. The `data` fields depend on the event: the last column lists which of the signature events above include each one. Names are shown as v1 sends them.

| Field                | Type   | Description                                              | Present on |
| -------------------- | ------ | -------------------------------------------------------- | ---------- |
| `event`              | string | The type of event (e.g., `signature.document.completed`) | All |
| `event_id`           | string | Unique identifier for this event instance                | All |
| `created_at`         | string | ISO 8601 timestamp when the event occurred               | All |
| `version`            | string | `"1.0"` on v1, `"2.0"` on v2                             | All |
| `data.document_id`   | string | Unique identifier of the signature document              | All |
| `data.title`         | string | Document title/name                                      | All |
| `data.status`        | string | Human-readable status                                    | sent, completed, finalization_failed, voided |
| `data.status_enum`   | string | Programmatic status enum value                           | completed, voided |
| `data.sent_at`       | string | When the document was dispatched to recipients           | sent |
| `data.recipient_id`  | string | Unique identifier of the recipient                       | viewed, recipient_signed, signed, email_bounced |
| `data.recipient_email` | string | Recipient's email address                              | viewed, recipient_signed, signed, email_bounced |
| `data.recipient_name`  | string | Recipient's display name                               | recipient_signed, email_bounced |
| `data.viewed_at`     | string | When the recipient first viewed the document             | viewed |
| `data.signed_at`     | string | When the signature was applied                           | recipient_signed, signed |
| `data.remaining_signers` | number | Count of signers who have not yet completed            | recipient_signed, signed |
| `data.is_final_signer` | boolean | `true` only when this was the last required signature   | recipient_signed |
| `data.completed_at`  | string | When the document was completed                          | completed |
| `data.document_hash` | string | Document content hash for integrity verification         | completed, voided |
| `data.failed_at`     | string | When finalization failed                                 | finalization_failed |
| `data.failure_step`  | string | Which step failed (e.g. `document_finalization`)         | finalization_failed |
| `data.voided_at`     | string | When the document was voided                             | voided |
| `data.void_reason`   | string | Reason for voiding                                       | voided |
| `data.delivery_status` | string | `bounced`, `blocked`, or `complained`                  | email_bounced |
| `data.reason`        | string | Why the email didn't arrive (see the table above)        | email_bounced |

## Signature Verification

Every webhook request includes an `x-turbodocx-signature` header that you should verify to ensure the webhook is genuinely from TurboDocx.

### How It Works

1. TurboDocx creates a signature using HMAC-SHA256
2. The signature is computed from: `timestamp + "." + request_body`
3. The signature is sent in the `x-turbodocx-signature` header
4. Your endpoint verifies this signature using your webhook secret

### Verification Headers

Each webhook request includes these headers:

| Header                    | Description                                              |
| ------------------------- | -------------------------------------------------------- |
| `X-TurboDocx-Signature`   | HMAC signature for verification (format: `sha256=<hex>`) |
| `X-TurboDocx-Timestamp`   | Unix timestamp when the webhook was sent                 |
| `X-TurboDocx-Event`       | The event type that triggered this webhook               |
| `X-TurboDocx-Delivery-Id` | Unique ID for this delivery attempt. A retry gets a new one, so dedupe on the payload's `event_id` (`eventId` on v2) instead. It is not the Delivery ID shown in the delivery log or returned by the API (use that one to replay) |

### Try it Now

<ScriptLoader
  scriptPath="webhooks/verification"
  id="webhook-verification-examples"
  label="Webhook Verification Examples"
/>

### SDK Verification Examples

Our SDKs include built-in webhook verification. The snippets below show the minimum receiver code; for the full SDK reference (createWebhook, updateWebhook, testWebhook, listWebhookDeliveries, replayWebhookDelivery, regenerateWebhookSecret, framework integration patterns, and gotchas), see the dedicated TurboWebhooks SDK pages:

- [TurboWebhooks JavaScript / TypeScript SDK](/docs/SDKs/webhooks?language=js)
- [TurboWebhooks Python SDK](/docs/SDKs/webhooks?language=python)
- [TurboWebhooks PHP SDK](/docs/SDKs/webhooks?language=php)
- [TurboWebhooks Go SDK](/docs/SDKs/webhooks?language=go)
- [TurboWebhooks Java SDK](/docs/SDKs/webhooks?language=java)

Here are examples for each language:


<Tabs groupId="language">
<TabItem value="js" label="JavaScript" default>

```typescript
import express from 'express';
import { verifyWebhookSignature } from '@turbodocx/sdk';

const app = express();

// Use express.raw: the signature is computed over the raw bytes.
app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.header('x-turbodocx-signature') ?? '';
  const timestamp = req.header('x-turbodocx-timestamp') ?? '';

  if (!verifyWebhookSignature(req.body, signature, timestamp, process.env.TURBODOCX_WEBHOOK_SECRET!)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  const event = JSON.parse(req.body.toString('utf8'));
  // Process event.event, event.event_id, event.data...
  res.status(200).json({ received: true });
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
import json
import os

from fastapi import FastAPI, HTTPException, Request
from turbodocx_sdk import verify_webhook_signature

app = FastAPI()

@app.post("/webhook")
async def handle_webhook(request: Request):
    raw_body = await request.body()  # raw bytes: the signature is computed over them
    signature = request.headers.get("x-turbodocx-signature", "")
    timestamp = request.headers.get("x-turbodocx-timestamp", "")

    if not verify_webhook_signature(raw_body, signature, timestamp, os.environ["TURBODOCX_WEBHOOK_SECRET"]):
        raise HTTPException(status_code=401, detail="Invalid signature")

    event = json.loads(raw_body)
    # Process event["event"], event["event_id"], event["data"]...
    return {"received": True}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php
use function TurboDocx\Utils\verifyWebhookSignature;

$rawBody   = file_get_contents('php://input'); // raw bytes: do not json_decode first
$signature = $_SERVER['HTTP_X_TURBODOCX_SIGNATURE'] ?? '';
$timestamp = $_SERVER['HTTP_X_TURBODOCX_TIMESTAMP'] ?? '';

if (!verifyWebhookSignature($rawBody, $signature, $timestamp, getenv('TURBODOCX_WEBHOOK_SECRET'))) {
    http_response_code(401);
    exit;
}

$event = json_decode($rawBody, true);
// Process $event['event'], $event['event_id'], $event['data']...
http_response_code(200);
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
    "encoding/json"
    "io"
    "log"
    "net/http"
    "os"

    turbodocx "github.com/TurboDocx/SDK/packages/go-sdk"
)

func webhookHandler(w http.ResponseWriter, r *http.Request) {
    rawBody, err := io.ReadAll(r.Body) // raw bytes: the signature is computed over them
    if err != nil {
        http.Error(w, "read failed", http.StatusBadRequest)
        return
    }

    signature := r.Header.Get("X-TurboDocx-Signature")
    timestamp := r.Header.Get("X-TurboDocx-Timestamp")
    if !turbodocx.VerifyWebhookSignature(rawBody, signature, timestamp, os.Getenv("TURBODOCX_WEBHOOK_SECRET"), nil) {
        http.Error(w, "Invalid signature", http.StatusUnauthorized)
        return
    }

    var event struct {
        Event   string          `json:"event"`
        EventID string          `json:"event_id"`
        Data    json.RawMessage `json:"data"`
    }
    if err := json.Unmarshal(rawBody, &event); err != nil {
        http.Error(w, "bad payload", http.StatusBadRequest)
        return
    }
    // Process event.Event, event.EventID, event.Data...
    w.WriteHeader(http.StatusOK)
}

func main() {
    http.HandleFunc("/webhook", webhookHandler)
    log.Fatal(http.ListenAndServe(":8080", nil))
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import com.turbodocx.WebhookSignatureVerifier;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class WebhookController {

    // Bind the body to byte[]: the signature is computed over the raw bytes.
    @PostMapping(value = "/webhook", consumes = "application/json")
    public ResponseEntity<Void> handleWebhook(
            @RequestBody byte[] rawBody,
            @RequestHeader("X-TurboDocx-Signature") String signature,
            @RequestHeader("X-TurboDocx-Timestamp") String timestamp) {

        if (!WebhookSignatureVerifier.verify(rawBody, signature, timestamp, System.getenv("TURBODOCX_WEBHOOK_SECRET"))) {
            return ResponseEntity.status(401).build();
        }

        // Parse rawBody as JSON and process "event", "event_id", "data"...
        return ResponseEntity.ok().build();
    }
}
```

</TabItem>
<TabItem value="ruby" label="Ruby">

```ruby
require "json"
require "sinatra"
require "turbodocx_sdk"

post "/webhook" do
  raw_body = request.body.read # raw bytes: the signature is computed over them

  valid = TurboDocxSdk.verify_webhook_signature(
    payload: raw_body,
    signature_header: request.env["HTTP_X_TURBODOCX_SIGNATURE"].to_s,
    timestamp_header: request.env["HTTP_X_TURBODOCX_TIMESTAMP"].to_s,
    secret: ENV.fetch("TURBODOCX_WEBHOOK_SECRET")
  )
  halt 401, "Invalid signature" unless valid

  event = JSON.parse(raw_body)
  # Process event["event"], event["event_id"], event["data"]...
  status 200
end
```

</TabItem>
</Tabs>

**Go deeper:** the [TurboWebhooks SDK pages](/docs/SDKs#turbowebhooks-sdks) cover the full management surface (create/update/delete the webhook, test-fire it, rotate the secret, list and replay delivery history) and per-framework receiver patterns (Express, FastAPI, Spring Boot, net/http, Gin, Laravel, …).

### Security Best Practices

1. **Always verify signatures**: Never process webhooks without verifying the signature
2. **Use HTTPS and a public address**: Webhook URLs must be HTTPS and resolve to a public internet address; TurboDocx rejects `http://` URLs and private or internal addresses, so use an HTTPS tunnel when testing locally
3. **Store secrets securely**: Keep webhook secrets in environment variables or secure vaults
4. **Implement timestamp validation**: Reject webhooks with timestamps older than 5 minutes
5. **Use timing-safe comparison**: Prevent timing attacks when comparing signatures
6. **Handle retries idempotently**: Dedupe on the payload's `event_id` (`eventId` on v2), which stays the same across retries (`X-TurboDocx-Delivery-Id` changes on every attempt). A manual replay resends the same payload, so it keeps the same `event_id` too: if you want a replay to be processed again, clear that event's record first
7. **Respond quickly**: Return 200 OK immediately and process webhooks asynchronously
8. **Log failures**: Keep logs of signature verification failures for security monitoring

## Delivery & Retries

### Delivery Behavior

- **Timeout**: Each delivery attempt has a 10-second timeout
- **Success Criteria**: Only HTTP 2xx status codes are considered successful; redirects (3xx) are not followed and count as a failure
- **Retry Logic**: Failed deliveries are automatically retried up to 2 more times (3 attempts in total)
- **Retry Schedule**: Exponential backoff: the 2nd attempt about 1 minute after the 1st, the 3rd about 5 minutes after the 2nd
- **Address Check**: Each attempt resolves the URL's host again and connects only to the public addresses it checked. If the host now resolves to a private or internal address, the attempt fails with "The URL points at a private or internal network address." and is retried like any other failure
- **Delivery Order**: Webhooks are delivered to all configured URLs in parallel

### Handling Failures

When a webhook delivery fails:

1. **Automatic Retries**: The system will automatically retry failed deliveries
2. **Delivery log**: Every delivery is listed with its attempts
3. **Send again**: Open a delivery and click **Send again**
4. **Error Details**: Response status codes and error messages are captured

### Best Practices for Your Endpoint

1. **Return 200 OK quickly**: Process webhooks asynchronously to avoid timeouts
2. **Implement idempotency**: Handle duplicate deliveries gracefully
3. **Queue for processing**: Use a message queue for reliable processing
4. **Monitor your endpoint**: Set up alerting for webhook processing failures
5. **Handle all event types**: Be prepared for new event types in the future

## Testing Webhooks

### Using the Test Feature

1. Open the webhook in **Settings > Webhooks** and click **Send a test event**. It sends one sample event to every endpoint.
2. Open the **Delivery log** to see how your app answered.
3. To test for real, send yourself a document and sign it.

From code, call [Test Webhook](/docs/API/test-webhook) or `testWebhook` in the [TurboWebhooks SDK](/docs/SDKs#turbowebhooks-sdks). You can pass the event you want.

A test event is signed, delivered and retried like a real one, in the webhook's own payload version, and has the same fields as the real event. The values are samples: the event ID starts with `evt_test_`, and the IDs in `data` don't exist, so don't look them up. The call returns after the first attempt. Retries follow on their own.

### Development Tools

For local development, consider using:

- **ngrok**: Expose your local server to receive webhooks
- **Webhook.site**: Test webhook payloads without writing code
- **RequestBin**: Inspect webhook requests in real-time
- **Postman**: Simulate webhook requests for testing

### Testing Checklist

- [ ] Webhook endpoint returns 200 OK status
- [ ] Signature verification is working correctly
- [ ] Timestamp validation is implemented
- [ ] All event types are handled
- [ ] Error handling is in place
- [ ] Retry logic is handled idempotently
- [ ] Logs capture webhook processing details
- [ ] Performance under load has been tested

## Troubleshooting

### Common Issues

#### Webhook Not Receiving Events

**Symptoms**: Events occur but webhooks aren't triggered

**Solutions**:

- Verify webhook configuration is saved and active
- Check that you've subscribed to the correct events
- Ensure your endpoint URL is correct and accessible
- Review the delivery log for error messages

#### Signature Verification Failing

**Symptoms**: 401 Unauthorized responses from your endpoint

**Solutions**:

- Ensure you're using the raw request body (not parsed JSON)
- Verify the webhook secret matches exactly
- Check that you read the `X-TurboDocx-Signature` and `X-TurboDocx-Timestamp` headers by name; header names are case-insensitive, so match your framework's lookup (Express lowercases them, Go's `Header.Get` and Spring accept any case)
- Confirm timestamp validation isn't too strict

#### Timeouts

**Symptoms**: Webhook deliveries show timeout errors

**Solutions**:

- Return 200 OK immediately, process asynchronously
- Optimize endpoint performance
- Check network connectivity and firewall rules
- Consider increasing server resources

#### Duplicate Deliveries

**Symptoms**: Same event processed multiple times

**Solutions**:

- Implement idempotency using the payload's `event_id`, or `eventId` on v2 (the same on every retry; `X-TurboDocx-Delivery-Id` is new on each attempt)
- Store processed event IDs temporarily
- Use database constraints to prevent duplicates

### Getting Help

If you encounter issues not covered here:

1. **Check the delivery log** for detailed error messages
2. **Review your endpoint logs** for processing errors
3. **Test with a simple endpoint** to isolate issues
4. **Contact Support** with your webhook configuration details and error messages

## API Reference

### Webhook Object

```json
{
  "id": "6f1c2d3e-4b5a-4c7d-8e9f-0a1b2c3d4e5f",
  "orgId": "9a8b7c6d-5e4f-4a3b-9c2d-1e0f9a8b7c6d",
  "name": "signature",
  "urls": [
    "https://api.example.com/webhooks/turbosign",
    "https://backup.example.com/webhooks"
  ],
  "events": [
    "signature.document.sent",
    "signature.document.viewed",
    "signature.document.recipient_signed",
    "signature.document.signed",
    "signature.document.completed",
    "signature.document.finalization_failed",
    "signature.document.voided",
    "signature.recipient.email_bounced"
  ],
  "legacyFormat": true,
  "secretExists": true,
  "maskedSecret": "whs***f6a",
  "isActive": 1,
  "metadata": null,
  "createdBy": "3c2b1a0f-9e8d-4c7b-a6f5-e4d3c2b1a0f9",
  "createdOn": "2024-01-15T09:00:00.000Z",
  "updatedOn": "2024-01-15T09:00:00.000Z",
  "deliveryStats": {
    "totalDeliveries": 4,
    "successfulDeliveries": 3,
    "failedDeliveries": 1,
    "pendingRetries": 0
  }
}
```

`legacyFormat` is `true` on v1 and `false` on v2, and `events` uses that version's names. Fetching a single webhook also returns `availableEvents`, the names of the events you can subscribe to. For labels and descriptions, call [List Webhook Events](/docs/API/list-webhook-events). Flags such as `isActive` and the delivery's `isDelivered` come back as `1` / `0`, so check them as truthy values rather than comparing with `true`.

### Delivery Object

```json
{
  "id": "0ebddb5e-7c1a-4f2b-9d3e-5a6b7c8d9e0f",
  "eventType": "signature.document.completed",
  "eventId": "evt_01daa4ba531c42938f861c5a9ce9a5f2",
  "url": "https://api.example.com/webhooks/turbosign",
  "httpStatus": 200,
  "responseBody": "{\"received\":true}",
  "attemptCount": 1,
  "maxAttempts": 3,
  "isDelivered": 1,
  "deliveredAt": "2024-01-15T10:30:05.000Z",
  "nextRetryAt": null,
  "errorMessage": null,
  "status": "delivered",
  "createdOn": "2024-01-15T10:30:00.000Z",
  "updatedOn": "2024-01-15T10:30:05.000Z"
}
```

`status` is one of `delivered`, `retrying`, `failed` (all attempts used) or `pending`. [Get Webhook Delivery](/docs/API/get-webhook-delivery) returns one delivery with its `payload`.


---

## Next Steps

- [Learn about TurboSign](/docs/TurboSign/Setting-up-TurboSign)
- [Explore API Documentation](/docs/API/turbodocx-api-documentation)
- [View Integration Guides](https://www.turbodocx.com/integrations)
