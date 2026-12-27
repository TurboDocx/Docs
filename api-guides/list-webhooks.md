## Overview

The List Webhooks endpoint returns every webhook of your organization, active and paused, with its events, URLs, payload version and delivery counts.

## When to use it

Use it to find a webhook's `name`, which every other webhook endpoint takes in its path, or to find the webhooks that still send v1 payloads (`"legacyFormat": true`).

## Request notes

The signing secret is never returned here, only a masked form. Requires an API key with the administrator role.

## Related endpoints

- [Create Webhook](/docs/API/create-webhook) to add one
- [Get Webhook](/docs/API/get-webhook) for one webhook in detail
