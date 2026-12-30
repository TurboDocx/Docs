---
slug: "/"
title: "Welcome"
sidebar_position: 1
description: Get started with TurboDocx documentation. Learn document automation, template creation, digital signatures, integrations, and API usage.
keywords:
  - turbodocx
  - document automation
  - template creation
  - getting started
  - digital signatures
  - document generation
  - verify your email
  - sign in
  - forgot password
  - create an account
hide_table_of_contents: true
---

import { HomeIcon, HomeSearch } from '@site/src/components/DocsHome';

# TurboDocx documentation

Guides for the app, connections to the tools you already use, and the API.

<HomeSearch />

<div className="dx-home-links">

Suggested

- [Send a document for signature](./TurboSign/Setting-up-TurboSign.md)
- [Create a template](./TurboDocx-Templating/How-to-Create-a-Template.md)
- [Build a quote](./TurboQuote/Creating-a-New-Quote.md)
- [Find your API key](./SDKs/index.md#1-get-your-credentials)

</div>

## Using TurboDocx

<div className="dx-tiles">
<div>

<HomeIcon name="file" />

### [Documents and templates](/docs/category/turbodocx-templating) {#generate-documents-and-presentations}

Turn a Word or PowerPoint file into a reusable template, then fill it in.

- [Create a template](./TurboDocx-Templating/How-to-Create-a-Template.md)
- [Create a deliverable](./TurboDocx-Templating/How-to-Create-a-Deliverable.md)
- [Variables](./TurboDocx-Templating/Additional-Information.md)

</div>
<div>

<HomeIcon name="sign" />

### [TurboSign](/docs/category/turbosign) {#get-documents-signed}

Send documents for e-signature and track who has signed.

- [Send a document for signature](./TurboSign/Setting-up-TurboSign.md)
- [Manage your signatures](./TurboSign/Managing-Your-Signatures.md)
- [Send in bulk](./TurboSign/Bulk-Signature-Sending.md)

</div>
<div>

<HomeIcon name="quote" />

### [TurboQuote](/docs/category/turboquote) {#build-and-send-quotes}

Build quotes and proposals from products and price books.

- [Create a quote](./TurboQuote/Creating-a-New-Quote.md)
- [Add a product](./TurboQuote/Adding-a-New-Product.md)
- [Quote numbering](./TurboQuote/How-to-Configure-Quote-Numbering.md)

</div>
<div>

<HomeIcon name="automation" />

### [Automation](/docs/category/pipelines)

Pipelines take a folder of documents through extraction and signing.

- [How Pipelines work](./Pipelines/TurboDocx-Pipelines.md)
- [Create an e-signature pipeline](./Pipelines/Creating-an-E-Signature-Pipeline.md)

</div>
</div>

## Connect your other tools

<div className="dx-home-tools">

- [Salesforce](./Integrations/SalesForce.md)
- [HubSpot](./Integrations/Hubspot.md)
- [Wrike](./Integrations/Wrike/index.md)
- [Google Drive](./Integrations/Google-Drive.md)
- [OneDrive and SharePoint](./Integrations/OneDrive-and-SharePoint.md)
- [Zoom](./Integrations/Zoom.md)
- [Microsoft Teams](./Integrations/Teams.md)
- [Fireflies AI](./Integrations/Fireflies.md)
- [ConnectWise PSA](./Integrations/ConnectWise-PSA.md)
- [AI apps (MCP)](./Integrations/MCP-Server.md)
- [All integrations](/docs/category/integrations)

</div>

## For developers: code, API and SDKs {#build-on-the-api-and-sdks}

<div className="dx-tiles">
<div>

<HomeIcon name="key" />

### [API & SDK basics](/docs/API)

Get your API key, install an SDK in your language, make a first call.

</div>
<div>

<HomeIcon name="code" />

### [TurboSign API & SDK](/docs/category/turbosign-api-and-sdk)

Send, track and embed signing from your own code. Webhooks.

</div>
<div>

<HomeIcon name="code" />

### [TurboQuote API & SDK](/docs/category/turboquote-api-and-sdk)

Create and send quotes from code.

</div>
<div>

<HomeIcon name="terminal" />

### [Documents API & SDK](/docs/category/documents-api-and-sdk)

Templates, variables and generated documents: every endpoint.

</div>
</div>

## Account and sign-in help

<div className="dx-home-help">
<div>

<HomeIcon name="user" />

[Sign in or create an account](#sign-in-or-create-an-account)

One sign-in page for everyone: work email, Google or your company single sign-on.

</div>
<div>

<HomeIcon name="key" />

[Forgot your password](#forgot-your-password)

Reset it from the sign-in page. With single sign-on, use your identity provider.

</div>
<div>

<HomeIcon name="mail" />

[Please verify your email](#please-verify-your-email)

What the message means and how to get a new verification email.

</div>
<div>

<HomeIcon name="shield" />

[Set up single sign-on (SSO)](./Advanced-Configuration/Single-Sign-On.md)

For admins: connect your identity provider over SAML or OpenID Connect.

</div>
</div>

## What TurboDocx does

TurboDocx generates DOCX and PPTX documents from templates, collects legally binding e-signatures with TurboSign, and builds sales quotes and proposals with TurboQuote. Every product works from the TurboDocx app, a REST API, or an official SDK, so you can do this by hand or automate it from your own systems.

## What you need before you start

- A TurboDocx account and access to your organization's [Dashboard](./Dashboard.md).
- For API or SDK work: an API key and organization ID, generated from your organization settings in the app.
- For SSO, SCIM or SharePoint setup: admin access to your TurboDocx organization and to your identity provider.

## Sign in or create an account

TurboDocx uses one sign-in page for everyone. It opens whenever you visit the app signed out.

### Sign in

1. Go to the TurboDocx app. The **Sign in to TurboDocx** page asks you to enter your work email.
2. Enter your email and continue.
3. What happens next depends on your account:
   - If your company has set up [single sign-on](./Advanced-Configuration/Single-Sign-On.md#how-sign-in-finds-your-companys-sso), you go straight to your company's own sign-in. No TurboDocx password is needed.
   - If you use a TurboDocx password, enter it on the **Enter your password** page.
   - If you use Google, choose the Google sign-in option and pick your account.
4. You land on your home page.

### Create an account

1. On the **Sign in to TurboDocx** page, click **Create an account**.
2. Fill in the **Create your account** form, or use the Google sign-in option.
3. Verify your email address if asked. Look for the message we send and follow the link in it.

### Forgot your password

1. Enter your email on the sign-in page, then click **Forgot password?** on the **Enter your password** page.
2. Follow the instructions in the email we send you to choose a new password. If nothing arrives, check your spam folder.
3. Sign in with the new password.

If your company uses single sign-on, there is no TurboDocx password to reset. Reset it with your company's identity provider or ask your IT admin.

## Start from your home page

When you sign in, your home page is the AI Assistant. Type what you need in plain words, such as "what is waiting on a signature?", or attach a Word or PDF file and ask what to do with it. Nothing is sent or changed until you approve it.

- [How to Use the AI Assistant](./How-to-Use-the-AI-Assistant.md): ask questions, attach files, turn a document into a template, and approve what it sends.
- [Dashboard](./Dashboard.md): see which documents are waiting for signature and send reminders. To open it, click **Dashboard** in the left menu. If you don't see it, click **Browse** at the top of the menu first.

## Configure your organization

- [Single Sign-On (SSO)](./Advanced-Configuration/Single-Sign-On.md): let your organization authenticate through your own identity provider.
- [Domains](./Advanced-Configuration/Domains.md): prove an email domain once and reuse it for SSO.
- [SCIM Provisioning](./Advanced-Configuration/SCIM-Provisioning.md): automate user account creation, updates, and deactivation from your identity provider.

## Troubleshooting

If a document, template, or integration isn't behaving as expected, check that specific product's page first, most end with their own troubleshooting section, for example [Template Troubleshooting](./TurboDocx-Templating/Template-Troubleshooting.md). If you can't find an answer there, contact TurboDocx support with the organization name and a description of what you tried.

### "Please verify your email" when you sign in {#please-verify-your-email}

You may see a **Please verify your email** screen the first time you sign in with a new sign-in method that uses the same email address as an account you already have, before that address is verified. TurboDocx only connects a new sign-in to an existing account once the email address is verified, so nobody can take over an account with an unverified address.

To continue:

1. Open the verification link in the email we sent you. If you can't find it, click **Resend verification email**, then check your inbox and spam folder. The screen confirms with **Verification email sent. Check your inbox.**
2. Click **Sign in again** and sign in the same way as before.

You can request a new email once a minute. If you click resend again too soon, the screen says **A verification email was sent recently. Check your inbox (and spam), or try again in a minute.** Wait a minute, then try again.

If the screen says **We couldn't send the email right now. Please try again later.**, the email service is temporarily unavailable. Try again in a few minutes.

### "We couldn't load your account" after you sign in {#we-couldnt-load-your-account}

If you sign in successfully but TurboDocx can't connect you to your account, you see **We couldn't load your account** with one of these messages.

**"An account with your email address already signs in a different way."**
Your email address belongs to an account that is linked to another sign-in method, for example Google, Microsoft, or your company's single sign-on. Click **Sign out**, then sign in the way you usually do. If that doesn't work, contact TurboDocx support.

**"An account with a similar email address already exists. Contact support."**
Your address differs from an existing one only by an accent, for example `jose@example.com` and `josé@example.com`. TurboDocx can't tell which one you mean, so signing in again won't fix it. Contact support with both spellings and we will sort out which account is yours.

**"Sign in with your existing password or SSO, or contact support."**
Your email matches an account that was created before the new sign-in page. For security, a brand new sign-in can't be attached to it automatically. Click **Sign out**, then sign in with the password you have always used, or through your company's single sign-on. If you no longer know your password, use **Forgot password?** on the sign-in page. If that doesn't work, contact support.

**"The sign-in service is temporarily unavailable. Please try again in a moment."**
We couldn't reach the sign-in service. Click **Retry**. You don't need to sign in again.

### "Sign-in unavailable" {#sign-in-unavailable}

If the sign-in page can't open, you see **Sign-in unavailable** with the message **We couldn't reach the sign-in service. Check your connection and try again.** Check that you are online, then click **Retry**. If it keeps happening, contact TurboDocx support.

## Frequently asked questions

**Do I need to write code to use TurboDocx?**
No. Templates, deliverables, quotes, and signature requests can all be created from the TurboDocx app, either through its pages or by asking the AI Assistant on your home page. The API and SDKs exist for teams that want to automate the same actions from their own systems.

**Which document formats does TurboDocx generate?**
DOCX and PPTX from templates, and PDF from TurboSign and document conversion.

**Where do I find my API key and organization ID?**
In your organization settings inside the TurboDocx app. See "How to Get Your Credentials" in the [SDKs Overview](./SDKs/index.md) for the exact steps.

**Is TurboDocx multi-tenant?**
Yes. Access is organized by TurboDocx organization, and features like SSO and SCIM are configured per organization.
