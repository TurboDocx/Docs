---
title: Single Sign-On (SSO) Configuration
description: Set up, manage and turn off single sign-on for your TurboDocx organization yourself, with Microsoft Entra ID, Okta, Google Workspace or any SAML 2.0 provider.
keywords:
  - single sign-on
  - sso configuration
  - self-serve sso
  - saml integration
  - openid connect
  - azure ad sso
  - entra id sso
  - okta sso
  - google workspace sso
  - turn off sso
  - turbodocx authentication
---

# Single Sign-On (SSO) Configuration

With single sign-on, the people in your organization sign in to TurboDocx with your company's own account (for example Microsoft or Google) instead of a separate TurboDocx password. Organization admins set it up, change it and turn it off themselves, from **Settings > Organization > Security and SSO**. No support ticket is needed.

SSO has guided setup for Microsoft Entra ID (Azure AD), Okta and Google Workspace, and works with any other provider over SAML 2.0. It is included in every paid plan: Team, Pro and Enterprise. See [Plan changes](#plan-changes) for what happens if your plan changes.

## How SSO works {#how-sso-works}

Setting up SSO connects two things: your **identity provider** (the system that holds your company accounts) and one or more **email domains** that your organization has proven it owns.

```mermaid
flowchart LR
    A[1. Prove your domain<br/>in Settings > Domains] --> B[2. Pick your provider]
    B --> C[3. Connect it]
    C --> D[4. Choose the domains]
    D --> E[5. Test sign-in]
    E --> F[6. Turn on SSO]
```

Everything before step 6 is safe. Nobody's sign-in changes until you turn SSO on, and you can stop and come back at any point: the wizard saves your progress.

## Prerequisites

- A paid TurboDocx plan (Team, Pro or Enterprise).
- You are an admin of your TurboDocx organization.
- Admin access to your identity provider, to create an app for TurboDocx.
- A proven email domain. If you haven't added one yet, start with [Domains](./Domains.md). The wizard also lets you add one on the way.
- SSO changes need you to be signed in to TurboDocx. API keys can read SSO settings but can't change them.

## Set up SSO {#set-up-sso}

Open **Settings > Organization > Security and SSO** and select **Set up SSO**. The wizard has five steps.

### Step 1: Pick your provider

Choose the provider your team already signs in with. Not sure? Ask whoever manages your company email accounts.

![Step 1 of the SSO setup wizard showing four provider choices: Microsoft Entra ID, Okta, Google Workspace and Other SAML 2.0](/img/sso/setup-provider.png)

| Choice | Use it for |
| --- | --- |
| **Microsoft Entra ID** | Microsoft 365 companies (formerly Azure AD). |
| **Okta** | Okta on an okta.com address. If your Okta sign-in page uses your own web address, enter the okta.com one, or choose Other SAML 2.0. |
| **Google Workspace** | Google Workspace, connected over OpenID Connect. |
| **Other SAML 2.0** | OneLogin, JumpCloud, PingOne, ADFS and other SAML providers. |

You can change your choice later. Switching provider clears step 2.

### Step 2: Connect your provider

This step has two halves.

1. **Add TurboDocx to your provider.** TurboDocx shows the values your provider asks for, each with a **Copy** button. Depending on the provider these are the redirect URI (callback URL), the scopes, or the reply URL and audience for SAML. An expandable **How to do this** section walks through the provider's own screens.
2. **Paste your app's details back.** Copy the values your provider gives you into the form:

| Provider | What you paste |
| --- | --- |
| Microsoft Entra ID | **Directory (tenant) ID**, **Application (client) ID**, **Client secret** and **Secret expires**. |
| Okta | **Okta domain**, **Client ID** and **Client secret**. |
| Google Workspace | **Client ID** and **Client secret**. Set the app's user type to Internal in Google, so only people in your Workspace can sign in. |
| Other SAML 2.0 | Your provider's metadata, as a **Metadata URL** or an uploaded file, or **Enter manually** with the sign-in URL, entity ID and signing certificate. |

For **Other SAML 2.0**, your provider needs an HTTP-Redirect sign-in URL. Send each person's email address as the Name ID, and add the attributes `email`, `firstName` and `lastName`, so new people join with their name filled in.

The client secret goes straight to the TurboDocx sign-in service. It is never shown again and never kept in the page. Because secrets and certificates expire, enter the expiry date in **Secret expires**: TurboDocx emails your admins 30, 14, 7 and 1 days before it and again if it expires, and shows a notice on the Security and SSO page.

#### Match people by {#match-people-by}

TurboDocx recognizes each person by one address from your provider. **Email address** is right for most companies. Choose the other option only if people's sign-in name, not their email, is the address they use in TurboDocx.

| Provider | Email address | The other choice |
| --- | --- | --- |
| Microsoft Entra ID | The email on their Microsoft profile, or the sign-in name if that is empty | **Sign-in name (UPN)** |
| Okta | The verified email on their Okta profile | **Okta username** |
| Other SAML 2.0 | The email attribute, or the Name ID if there is none | **Name ID** |
| Google Workspace | Always used: Google sends only the email | None |

Whichever you pick, the address must be on a domain you proved.

:::caution Only admins should be able to change it
TurboDocx trusts the address your provider sends. Before you turn SSO on, check that people can't edit their own value at your provider, for whichever option you pick. This applies to Google Workspace and Microsoft Entra ID too. If they can edit it, take away that permission, or pick the other option where there is one.
:::

A later change also affects people who sign in today. Anyone whose new value isn't the address they already use in TurboDocx can't sign in until you switch back. The same goes for Okta with **Email address** when Okta doesn't send the email as verified. Switching back lets them in again at their next sign-in.

:::caution SAML: keep each Name ID unique and unchanging
With SAML, the Name ID is how TurboDocx recognizes a person each time they sign in, whichever option you pick. Use a value that is unique, is never given to someone else, and that people can't edit themselves.
:::

Select **Save and continue**. TurboDocx checks that it can reach your provider before it saves.

### Step 3: Choose the domains

Pick which email domains sign in through your provider. The list shows the domains you have already proven in [Domains](./Domains.md), so no new DNS record is needed. If the domain you want isn't listed, select **Add another domain** and prove it here.

If anyone on the chosen domain can't be moved safely, the step shows them as **Blocked** and holds you back until they are resolved.

![Step 3 of the wizard with the domain acme.example ticked and a Blocking notice listing one person with an unverified email, with Resend verification and Remove buttons](/img/sso/setup-domain-blocked.png)

#### Blocked accounts

A person is blocked when their email address on your domain was never confirmed. TurboDocx can't be sure the account belongs to them, so it won't move it to your provider. Their email is masked in the list. For each blocked person, choose one of:

- **Resend verification** sends them the confirmation email again. When they confirm, the list clears by itself.
- **Remove from Acme Corp** takes them out of your organization. The Turn on step lists the same people, so you can resolve them there too. The **Turn on SSO** button reads **Resolve blocked accounts first** until none are left.

### Step 4: Test sign-in

Select **Test sign-in**. A window opens at your provider. Sign in with your own work account, on one of the chosen domains. TurboDocx checks three things before anyone relies on SSO: your provider lets you sign in, it sends your email address, and that email is on a domain you proved.

![Step 4 of the wizard showing Sign-in works with three passed checks, the email casey.rivera@acme.example and a Test again button](/img/sso/setup-test-passed.png)

If the test fails, the page says why in plain words, for example that the client secret was rejected, the account isn't assigned to the app, or you signed in with an account from a different directory. Fix it at your provider or in step 2 and select **Test again**. **Turn on SSO** stays unavailable until a test has passed.

### Step 5: Turn on SSO

The last step summarizes what will happen, so you can check it before anyone's sign-in changes.

![Step 5 of the wizard with a summary of the provider, domain and people who move, and the choices for new people and passwords](/img/sso/setup-turn-on.png)

The same page has two settings:

- **Add new people automatically.** When this is on, someone on your domain who signs in with SSO for the first time joins your organization on their own, with the role you pick under **They join as** (Contributor by default). When it is off, you invite people first, and anyone else sees "Ask your admin to invite you". See [Seats](#seats).
- **Passwords.** **Turn passwords off** makes your provider the only way in for people on the domain, so when IT disables someone, they are out. The page also shows **Keep passwords as a backup**. It isn't available yet.

If some of these people also belong to other TurboDocx workspaces, the page says how many. They use your provider there too, and the admins of those workspaces get an email about it.

Select **Turn on**, read the confirmation, tick the box and confirm. TurboDocx moves each person on the domain to your provider and emails them. Their documents and workspaces stay exactly as they were.

![The finished wizard showing SSO is on for acme.example, that 2 people got an email, and a Tell your team message to copy](/img/sso/setup-sso-on.png)

If you are signed in with an email that isn't on the chosen domains, you keep signing in the way you do today, so you can always fix SSO.

If a step fails partway, the page says so and offers **Try again**. Nobody is left half moved: the run continues where it stopped.

## What people on your domain experience {#how-sign-in-finds-your-companys-sso}

Your users don't need a special link. Everyone starts at the same TurboDocx sign-in page and enters their work email. TurboDocx looks at the domain, for example `acme.example`. If that domain uses SSO, the person is sent straight to your provider, signs in there and lands back in TurboDocx. If it doesn't, they continue with a TurboDocx password or another sign-in method.

This means:

- On a domain that uses SSO, only your provider can sign people in. Someone who gets in another way with an address on that domain is asked to sign out and enter their work email.
- Only domains you added to SSO are routed to your provider. Someone with a personal address, such as a contractor, signs in the usual way.
- Your provider can only vouch for addresses on your own proven domains.
- When SSO is turned on, each person on the domain gets an email. Their existing TurboDocx account is carried over when their email was already confirmed, so their documents and workspaces stay.
- Passwords and **Forgot password** are off for people on the domain.

### Seats {#seats}

An SSO sign-in counts as a seat like any other member. The Security and SSO page shows how many are used, for example "4 of 25 seats used".

- With **Add new people automatically** on, a first-time SSO sign-in takes a seat. If your plan has no free seat, the person sees **Ask your admin for a seat**, and your admins are told they tried to sign in. Free a seat or add seats in **Billing and usage**, and the person can sign in again.
- With it off, nobody is added by signing in. Invite people first, or they see **Ask your admin to invite you**.

![The Ask your admin for a seat screen shown to someone signing in when the organization has no free seats](/img/sso/signin-no-seat.png)

## Manage SSO {#manage-sso}

Once SSO is on, **Security and SSO** becomes a management page: your provider and its actions, the new-people setting, the domain list with how many people use each, and an **Activity** list of every SSO change, who made it and when. Every organization admin is emailed when SSO settings change or SSO is turned on, so a change can't happen unnoticed.

![The Security and SSO page with SSO on, showing the identity provider with Test sign-in, Edit and Replace secret, the new-people setting and the domain list](/img/sso/manage-sso-on.png)

### Edit the connection

Select **Edit** next to your provider to change its details, for example a new Okta domain or client ID. Because a wrong value stops everyone on the domain from signing in, TurboDocx asks you to **type the domain to confirm** before **Save changes** becomes available. Case and surrounding spaces don't matter.

After a save, the page shows **Untested since your last edit**. Select **Test sign-in** straight away to confirm everyone can still get in.

### Test again

Select **Test sign-in** on the management page at any time to check that the connection still works, without changing anything.

### Rotate an expiring secret {#rotate-secret}

When a client secret is close to expiring, the page shows a notice and **Replace secret**. Make a new secret at your provider, then select **Replace secret** and paste it in, with its new expiry date. For a SAML connection the matching action is **Update the certificate**.

![The Replace the client secret dialog with fields for the new secret and its expiry date](/img/sso/replace-secret.png)

The new secret replaces the old one right away. If you replace it soon after a passing test, no typed confirmation is needed; otherwise TurboDocx asks for the domain, as for any edit. Test sign-in afterwards.

Replace it before it expires. If it expires first, nobody on the domain can sign in through SSO until it is replaced.

### Add a domain

Select **Add a domain**, enter the domain and add the DNS record, as described in [Domains](./Domains.md). When TurboDocx finds the record, the page shows how many people would move and whether anyone is blocked. Select **Move 1 person to SSO** (the number matches the people on the domain) to start using it for sign-in. Those people get an email, as they did when SSO was first turned on.

![The Add a domain page showing Found your record, with the number of people who will move and a Move 1 person to SSO button](/img/sso/add-domain-found.png)

## Turn SSO off, and remove a domain {#turn-off-sso}

Turn SSO off when you are changing provider, or when you no longer want sign-in to go through your company account. It is always available to admins, even if your plan has changed.

```mermaid
flowchart TD
    A[Admin selects Turn off SSO] --> B[Types the domain to confirm]
    B --> C[TurboDocx moves each person back to a password]
    C --> D[Each person gets a Set a password email]
    D --> E[Person opens the link and chooses a password]
    E --> F[Person signs in with email and password]
```

### Turn off SSO

1. Open **Security and SSO** and select **Turn off SSO...**.
2. Type your domain to confirm.
3. Select **Turn off SSO**.

![The Turn off SSO dialog explaining that people get an email to set a password, and asking the admin to type a domain to confirm](/img/sso/turn-off-dialog.png)

The page shows the progress ("Moving back to passwords"), then "SSO is off". Your provider and domains are kept, so turning SSO on again is one step. Everyone on the domain signs in with a password again.

### What people receive

Each person on the domain gets an email titled **Set a password for TurboDocx**. It says their company no longer signs in with the identity provider and has a link to choose a password.

- The link opens a page with a **Set a password** button. The button works up to **5 times within 7 days**, so a person who is interrupted can come back.
- Once they have set a password, or after 7 days, the link shows "This link has expired". They can use **Forgot password** on the TurboDocx sign-in page to get a new link.
- Their documents, workspaces and role don't change.

If an admin turns SSO off by mistake, turn it back on straight away (see below) and ask people to ignore the email.

### Remove a domain

To stop one domain using SSO while the others keep it, select **Remove** on that domain in the Security and SSO domain list. Type the domain to confirm. The people on that domain stop using SSO and get the same **Set a password** email. Your other domains keep SSO.

![The Remove domain dialog for acme2.example, explaining that people stop using SSO and get an email, and asking for the domain to be typed](/img/sso/remove-domain-dialog.png)

Removing a domain from SSO doesn't delete the domain from your organization. It stays proven in **Settings > Domains**.

## Turn it back on, or delete the connection {#turn-on-again}

After SSO is turned off, the card shows **Turn on SSO...**, **Edit** and **Delete connection...**.

![The Security and SSO page with SSO off, showing the saved provider and domains, with Delete connection and Turn on SSO buttons](/img/sso/turned-off-card.png)

### Turn SSO back on

Select **Turn on SSO...**. TurboDocx first asks you to **test sign-in again**, because your provider may have changed while SSO was off. When the test has passed, the **Turn on SSO again?** dialog lists the people who move, the provider, the domains and any blocked accounts. Confirm, and people are moved back to your provider and emailed.

![The Turn on SSO again dialog listing 3 people moving, the provider, the domains and that no accounts are blocked](/img/sso/turn-back-on-dialog.png)

### Delete the connection

Select **Delete connection...** to remove the saved provider altogether. Delete connection only works on a connection that is turned off, so nobody's sign-in changes. Everyone keeps signing in with a password, and your domains stay in **Settings > Domains**. You can set SSO up again any time.

![The Delete this SSO connection dialog with Cancel and Delete connection buttons](/img/sso/delete-connection-dialog.png)

## Plan changes {#plan-changes}

SSO is part of paid plans. Two situations can switch it off for you.

**Your plan no longer includes SSO.** If your organization moves to a plan without SSO, TurboDocx turns SSO off automatically about a day after the change. The day gives you time to undo a mistaken downgrade. People on the domain get the same **Set a password** email as for a manual turn off. Until then the page shows a notice, and admins can select **Turn off SSO** sooner. After a downgrade you can still turn SSO off and delete the connection, but not create, edit or turn on SSO.

![The Security and SSO page for an organization whose plan does not include SSO, with an Upgrade button](/img/sso/plan-locked.png)

**A domain stops being verified.** TurboDocx rechecks each domain's DNS record every day. If the record goes missing, your admins get an email and the domain has a **14-day grace period**. During that time sign-in keeps working. Put the record back and nothing else is needed. If the record is still missing after 14 days, the domain is removed from SSO, and people with an email address on it can't sign in, because TurboDocx can no longer confirm that the domain is yours. Their documents and workspaces are kept. To let them back in, add and verify the domain again, then move it to SSO. If it was your last SSO domain, SSO turns off, so turn it back on too. If you no longer own the domain, contact TurboDocx support. See [Domains](./Domains.md#when-a-domain-stops-being-verified).

## Troubleshooting

**A person signed in through SSO but didn't get linked to their existing TurboDocx account.**
TurboDocx only links an SSO sign-in to an existing account when your provider reports the person's email as verified. With an unverified email, TurboDocx refuses the sign-in. This is intentional: it stops one person from claiming another person's account by asserting their address. Confirm your provider marks the email attribute as verified.

**The test fails with "you signed in to a different tenant" or "the account isn't assigned".**
You signed in with an account from another directory, or the account isn't assigned to the TurboDocx app at your provider. Assign the app to your own account and test again.

**The test says the client secret was rejected.**
The secret was mistyped or has expired. Make a new one at your provider and paste it in **Edit** or **Replace secret**.

**Turn on SSO is unavailable and says "Resolve blocked accounts first".**
Some people on the domain never confirmed their email. See [Blocked accounts](#blocked-accounts).

**A person with a personal address (for example a Gmail account) can't sign in through your SSO.**
That's expected: your connection is scoped to your proven domains. Invite that person as a regular TurboDocx member instead.

**A person sees "Ask your admin for a seat" or "Ask your admin to invite you".**
See [Seats](#seats).

**Nobody on the domain can sign in.**
Check **Security and SSO** for a notice about an expired secret or certificate, and replace it. If you can't fix it, an admin who isn't on the SSO domain can turn SSO off, or contact TurboDocx support.

## FAQ

**Which protocols does TurboDocx support?**
SAML 2.0 for any provider, and OpenID Connect (OIDC) for Microsoft Entra ID, Okta and Google Workspace.

**Does SSO replace TurboDocx passwords?**
For people on the domains you added, yes: they sign in through your provider and the password page is skipped. If your provider stops working, an admin who isn't on the SSO domain can turn SSO off.

**Is SSO included in my plan?**
Yes, if you are on Team, Pro or Enterprise. SSO is included in every paid plan. The Free plan doesn't have it.

**Do I need to contact TurboDocx to set up SSO?**
No. Organization admins set it up, edit it and turn it off in **Security and SSO**.

**Will people lose their documents when SSO is turned on or off?**
No. Moving between SSO and passwords changes how a person signs in. Their account, documents and workspaces stay the same.

**Can I combine SSO with automated user provisioning?**
Yes. Pair SSO with [SCIM Provisioning](./SCIM-Provisioning.md) so accounts are created, updated and deactivated automatically as your identity provider changes, on top of SSO handling how those users sign in. You can't set up provisioning from the **Security and SSO** page yet; contact TurboDocx support to turn it on.
