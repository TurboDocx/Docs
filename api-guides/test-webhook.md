## Overview

The Test Webhook endpoint sends a sample event delivery to every URL of the webhook and returns a per-URL summary of the result. It creates a real delivery record, identical to a delivery triggered by a real event, so it also shows up in [List Webhook Deliveries](/docs/API/list-webhook-deliveries).

## When to use it

Use this endpoint right after creating or updating a webhook to confirm your receiving endpoint is reachable and returns a 2xx response, before relying on it for real events.

## Request notes

Both `eventType` and `payload` are optional; left out, the webhook's first event is sent with sample data. The sample has the same fields as the real event and uses the webhook's payload version. A `payload` you pass is sent as `data` unchanged.

The call returns after the first attempt to each URL. A failed test is retried later like any other delivery.

## Related endpoints

- [Get Webhook](/docs/API/get-webhook) to confirm the webhook's URLs and events before testing
- [List Webhook Deliveries](/docs/API/list-webhook-deliveries) to review this and past delivery attempts
- [Replay Webhook Delivery](/docs/API/replay-webhook-delivery) to retry a specific failed delivery
