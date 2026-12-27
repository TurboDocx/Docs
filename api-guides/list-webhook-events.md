## Overview

The List Webhook Events endpoint returns every event a webhook can subscribe to, grouped by product, with a label and a description you can show to people.

## When to use it

Use it to build an event picker, or to check from code whether an event exists. To read about the events and their data, see [Webhook events](/docs/API/webhook-events).

## Request notes

`name` is the event's name on v2 and `legacyName` its name on v1. [Create Webhook](/docs/API/create-webhook) and [Update Webhook](/docs/API/update-webhook) accept both. Requires an API key with the administrator role.

Because this address ends in `/events`, a webhook can't be read by the name `events`. Pick another name.
