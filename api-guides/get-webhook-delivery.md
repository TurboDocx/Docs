## Overview

The Get Webhook Delivery endpoint returns one delivery with its `payload`, the JSON exactly as it was sent to your endpoint.

## When to use it

Use it to see what your endpoint received when a delivery failed, before you [replay it](/docs/API/replay-webhook-delivery).

## Request notes

The path uses the webhook's `name`. These pages show `signature`, the name every TurboDocx SDK uses. Put your own webhook's name there instead. `deliveryId` is the `id` from [List Webhook Deliveries](/docs/API/list-webhook-deliveries). It is not the `X-TurboDocx-Delivery-Id` header. The payload can hold names and email addresses, so treat it as personal data. Requires an API key with the administrator role.
