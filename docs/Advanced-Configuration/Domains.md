---
title: Domains
description: Prove once that your organization owns an email domain with a DNS TXT record, share the check link with IT, and reuse the domain for single sign-on and branding.
keywords:
  - domains
  - verify domain
  - dns txt record
  - domain verification
  - sso domain
  - turbodocx domains
---

# Domains

A domain is the part of an email address after the `@`, for example `acme.example`. TurboDocx asks you to prove that your organization owns a domain before it trusts anything tied to it, such as [single sign-on](./Single-Sign-On.md). You prove it once, in **Settings > Organization > Domains**, and every feature that needs the domain reuses that proof.

## How domain proof works {#how-domain-proof-works}

You add a DNS record that only the owner of the domain can create. TurboDocx looks for it, and once it is found the domain is **Verified**.

```mermaid
flowchart LR
    A[Add the domain] --> B[TurboDocx shows a TXT record]
    B --> C[You or IT add it at the DNS host]
    C --> D[TurboDocx checks for it]
    D --> E[Domain is Verified]
```

## Add and verify a domain {#add-and-verify-a-domain}

1. Open **Settings > Organization > Domains** and select **Add domain**. Adding a domain needs a paid plan.

   ![The Domains page before any domain is added, with an Add domain button](/img/sso/domains-empty.png)

2. Enter the domain, for example `acme.example`, and add it.
3. TurboDocx shows a TXT record with three parts: **Host / name**, **Type** (TXT) and **Value**. Use **Copy Host** and **Copy Value** so you don't mistype them.

   ![The page for acme.example with the TXT record's host, type and value, a Copy button for each, and the status Waiting for DNS](/img/sso/domain-dns-record.png)

4. At the place your domain's DNS is managed, create that record. Paste each part into its own box. Most DNS hosts add your domain to the end of the host name for you, so the page shows the host without it. If yours wants the full name, enter the one shown under the record.
5. Select **Check now**. While TurboDocx can't see the record yet the status is **Waiting for DNS**, with the time of the last check. TurboDocx also keeps checking on its own every few minutes. DNS changes can take a while to spread.
6. When the record is found the status becomes **Verified**, with the date.

If TurboDocx hasn't found the record after 14 days it stops checking and the page says so. Select **Check now** to start again. Keep the record in your DNS after the domain is verified, because TurboDocx rechecks it (see [When a domain stops being verified](#when-a-domain-stops-being-verified)).

### Send the steps to IT {#send-the-check-link-to-it}

If someone else manages your DNS, select **Email these steps**. Enter their address under **Send to** and add a note if you like. They receive the record and a **check link**. After they add the record, they open the link to see whether TurboDocx can find it.

![The public check page showing Record found and a message that the admin can finish setup](/img/sso/domain-public-check.png)

The check page needs no sign-in and shows only whether the record was found. If the link has expired it says so, and you can send a new one.

## What "Used for" means {#used-for}

Each verified domain has a **Used for** section. Proof is per organization and per domain, not per feature: each feature that uses the domain adds its own records, and ownership is proven only once. The section lists the features using the domain, for example **Sign-in (SSO)** once the domain is added to SSO, or **Not used yet**.

This is why [SSO setup](./Single-Sign-On.md#set-up-sso) offers your verified domains without asking for another DNS record.

## Remove a domain

Select **Remove domain...** on the domain's page. A domain that SSO uses must first be taken out of SSO, which moves its people back to passwords: see [Remove a domain](./Single-Sign-On.md#turn-off-sso) in the SSO guide.

## When a domain stops being verified {#when-a-domain-stops-being-verified}

TurboDocx rechecks the record every day. If it goes missing, your admins get an email. If the domain is used for SSO, a **14-day grace period** starts: sign-in keeps working and you can simply put the record back. If it is still missing after 14 days, the domain is removed from SSO, and people with an email address on it can't sign in until you add and verify it again and move it back to SSO. Their documents and workspaces are kept. If it was your last SSO domain, SSO turns off too.

## Troubleshooting

**The status stays "Waiting for DNS".**
Check that the host and value match exactly, that the type is TXT, and that you didn't add the domain name twice in the host. Wait a few minutes and select **Check now**.

**The check link says it has expired.**
Select **Email these steps** again to send a new one.
