## Overview

The Create Webhook endpoint registers a webhook that TurboDocx calls when something happens in your organization, such as a document being signed, a quote being accepted or a pipeline run failing. Each webhook needs a unique `name`; every TurboDocx SDK sends `"signature"`. A second create call with a name that is already in use returns `409`, also when the webhook holding it is paused. Update or delete that one instead.

## When to use it

Use this endpoint once, during integration setup, to start receiving events instead of polling the API. To change the URLs or subscribed events later, use [Update Webhook](/docs/API/update-webhook) rather than creating a new one.

## Request notes

`urls` accepts up to 10 HTTPS endpoints (plain HTTP is rejected). Each must resolve to a public internet address: a URL whose host is private or internal (such as `localhost`, `10.x.x.x`, `192.168.x.x` or a cloud metadata address), or doesn't resolve at all, is refused with `400` and `"error": "WebhookUrlNotAllowed"`. A URL can have up to 500 characters. `events` takes any names from [Webhook events](/docs/API/webhook-events). Send `"legacyFormat": false` to get v2 payloads (camelCase); left out, the webhook sends v1. See [Payload versions](/docs/TurboSign/Webhooks#payload-versions). Requires an API key with the administrator role.

## Related endpoints

- [List Webhook Events](/docs/API/list-webhook-events) to see what you can subscribe to
- [Get Webhook](/docs/API/get-webhook) to view the webhook you created, its delivery stats, and available event types
- [Update Webhook](/docs/API/update-webhook) to change its URLs, events, or active state
- [Test Webhook](/docs/API/test-webhook) to send a sample event before going live
