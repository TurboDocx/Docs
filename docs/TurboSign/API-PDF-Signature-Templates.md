---
title: Send a PDF Signature Template from Code
sidebar_position: 7.6
description: "Send a saved PDF signature template with the TurboDocx SDK or API: pass the template ID and one recipient per role, with no fields in your code."
keywords:
  - send template from api
  - signer roles api
  - role keys
  - templateId
  - pdf signature template api
  - turbosign sdk template
---

# Send a PDF Signature Template from Code

Send a saved PDF template from your own app with the TurboDocx SDK or API, without placing any fields in code. Each recipient names a role, and the fields you placed for that role come with it. To make the template first, see [How to Use a PDF as a Signature Template](./PDF-Signature-Templates.md).

## Get the code for your template

1. Turn on **Dev Mode** in TurboDocx.
2. Open the template's page. The **Use via API** panel shows ready-to-paste code with your
   template ID, organization ID and role keys.
3. On the send page, the **Code** button shows **Send this template by role**.

![Use via API panel on the template page showing the template ID and a code sample with role keys](/img/pdf_signature_templates/26_use_via_api_panel.png)

## Role keys

Each role has a **key** made from its name: **Client** becomes `client` and **Account Manager**
becomes `account_manager`. Once the template is saved, the key of a role you named never
changes, even if you rename it. A role left as **Signer 1** or **Signer 2** uses `signer_1` or
`signer_2`, which follow its position, so name the role if your code depends on it. Use the key in
your code, not the name shown in the app.

```ts
await TurboSign.sendSignature({
  templateId: "your-template-id",
  recipients: [{ role: "client", name: "Jane Doe", email: "jane@example.com" }],
})
```

For how keys are made, every parameter and every error, see
[Sending with signer roles](./API-Signatures.md#how-role-keys-are-made) in the TurboSign API reference.
