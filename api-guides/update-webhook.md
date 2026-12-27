## Overview

The Update Webhook endpoint changes a webhook's URLs, subscribed events, name, payload version, or active state. Every field is optional; send only what you want to change, and the rest is left untouched.

## When to use it

Use this endpoint to rotate delivery URLs, add or remove subscribed event types, or temporarily pause delivery by setting `isActive` to `false` without deleting the webhook and losing its secret and delivery history.

## Request notes

`urls` and `events` each replace the webhook's full list, they do not merge with the existing values. New `urls` are checked as on create: each must be HTTPS and resolve to a public internet address, or the update is refused with `400` and `"error": "WebhookUrlNotAllowed"`. If you include `name`, it must not be in use by another webhook of your organization, active or paused.

`legacyFormat` moves the webhook between payload versions: `false` sends v2, `true` goes back to v1. It changes every event at once, for all the webhook's URLs, so update your receiver first. Left out, the version stays as it is. See [Upgrade from v1 to v2](/docs/TurboSign/Webhooks#upgrade-from-v1-to-v2).

The path uses the webhook's `name`. These pages show `signature`, the name every TurboDocx SDK uses. Put your own webhook's name there instead.

## Related endpoints

- [Get Webhook](/docs/API/get-webhook) to view the current configuration before editing
- [Regenerate Webhook Secret](/docs/API/regenerate-webhook-secret) to rotate the signing secret without changing anything else
- [Delete Webhook](/docs/API/delete-webhook) to remove the webhook entirely
