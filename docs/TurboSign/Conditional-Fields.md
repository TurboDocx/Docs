---
title: Conditional (IF/THEN) Fields
sidebar_position: 4.5
description: "Add IF/THEN logic to TurboSign documents: a controlling checkbox shows or unlocks dependent fields. Set it up in the app or via the API and SDKs."
keywords:
  - turbosign conditional fields
  - if then fields
  - conditional signature fields
  - dynamic signature form
  - show field on checkbox
  - unlock field on checkbox
  - conditional fields ui
  - controllingFieldKey
  - fieldKey
  - conditional rule
  - conditional logic esignature
---

# Conditional (IF/THEN) Fields

Conditional fields let a document react to what the signer does. A **controlling checkbox**
decides whether one or more **dependent fields** are shown or unlocked, so signers only fill in
the fields that actually apply to them.

A classic example: a reviewer ticks **"Request changes"**, and only then does a text box appear
asking them to explain what to change. If they leave the box unticked, the text box never gets in
the way.

## Two ways a field can react

Every conditional field starts in one of two states and changes when the condition is met:

| Behavior | Starting state of the dependent field | When the condition is met |
| -------- | ------------------------------------- | ------------------------- |
| **Show** | **Hidden** (left out of the signed PDF entirely) | The field appears        |
| **Unlock** | **Visible but read-only**           | The field becomes fillable |

Use **Show** when the field is irrelevant unless the box is set (a reason box that only matters if
changes are requested). Use **Unlock** when the field should always be visible for context but must
not be edited until the signer opts in (an amount field that stays greyed out until "Override
default amount" is ticked).

## In the app

Set up conditional fields while you place fields on a document, on the **Assign Fields** step of
the signature flow. This example rebuilds the reviewer scenario: a checkbox that reveals a
"please explain" text box.

### Step 1: Open the field editor

Start a new signature request, upload your document, add your recipient, and continue to the
**Assign Fields** step. On a computer, the field types are on the right. On a smaller screen, click
**Fields** at the top, or tap **Field** at the bottom of a phone. See
[How do I place fields on a phone or tablet?](./Setting-up-TurboSign.md#place-fields-on-a-phone-or-tablet)

### Step 2: Add the checkbox and the field it controls

Click **Checkbox**, then click the document where it goes. This is the controlling box. Then place
the field it will control (here, a **Text** field) the same way.

{/* SCREENSHOT: turbosign/conditional-fields/02-add-fields.png - The Checkbox and Text field types highlighted, both placed on the page */}

### Step 3: Turn on the rule

Click the dependent field (the text box) to open its settings (on a touch screen, tap it, then tap
**⋯**), then open **Only show this field
sometimes** and set the rule:

- **Which checkbox?** — pick the controlling checkbox you just added.
- **Show it when the box is** — choose **Ticked** or **Not ticked**.
- **Until then, this field is** — choose **Hidden** (the field is left out until the condition is
  met) or **Visible, but not fillable** (the field shows but can't be typed in yet).

A plain-English summary underneath confirms the rule, for example *"This field stays hidden until
Checkbox 1 is ticked."*

{/* SCREENSHOT: turbosign/conditional-fields/03-rule-builder.png - Replace: the rule builder */}

![The "Only show this field sometimes" rule builder with the checkbox, condition, and starting-state controls highlighted](/img/turbosign/conditional-fields/03-rule-builder.png)

### Step 4: Send

Finish placing any other fields and send the document. The signer sees the dependent field appear
(or unlock) only when they set the controlling checkbox the way your rule specifies.

:::note Keep the checkbox and its dependent fields with the same signer
The controlling checkbox and the fields it controls should belong to the **same recipient**, so the
person ticking the box is the same person who fills in the revealed field.

A required field that is still hidden or locked doesn't stop the signer from finishing.
:::

## With the API and SDKs

<span id="how-it-works"></span><span id="the-metadata-contract"></span><span id="worked-example-a-checkbox-reveals-a-text-field"></span><span id="worked-example-a-checkbox-unlocks-a-locked-field"></span><span id="reveal-a-field-when-a-box-is-cleared"></span><span id="validation-and-fail-open-behavior"></span><span id="tips"></span><span id="how-the-app-maps-to-the-api"></span><span id="related"></span>

To set the same rule from code, see the [Conditional Fields API](./API-Conditional-Fields.md): the `metadata` rule, worked examples and validation.
