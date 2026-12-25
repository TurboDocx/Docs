---
title: Zoom Integration
sidebar_position: 4
description: Turn Zoom transcripts into documents, proposals, and slide decks. Speed up follow-ups, sales cycles, and client onboarding with AI.
keywords: 
  - zoom meeting documents
  - zoom call transcripts
  - zoom to powerpoint
  - zoom to google slides
  - zoom meeting notes
  - zoom presentation maker
  - zoom meeting summary
  - zoom transcript to document
  - meeting follow-up documents
  - zoom recording to presentation
  - automated meeting documentation
  - zoom integration document generation
  - zoom ai presentation generation
  - zoom ai powerpoint generation
  - zoom to proposal
  - zoom to contract
  - zoom to quote
  - zoom meeting proposals
  - zoom call documentation
  - zoom transcript automation
  - meeting to document automation
---

# Turn Your Zoom Meetings into Professional Documents & Presentations

Connect Zoom to TurboDocx to turn your meeting transcripts into documents and presentations. You create a Zoom app once, enter its credentials in TurboDocx, then pick a transcript whenever you fill in a document.

<div className="dx-meta">

- You need: a Zoom account with **cloud recording** and transcription turned on
- Admin rights to create a Zoom app, or help from your IT team
- The **Administrator** role in TurboDocx

</div>

<span id="what-you-can-create"></span>

You can use a transcript in meeting minutes and action items, client presentations, project proposals, follow-up reports and sales materials.

<span id="before-you-begin"></span>

:::note
TurboDocx can only read recordings stored in Zoom's cloud, not local ones. Not sure if you have cloud recording? Look for the "Cloud" option when you start recording a meeting, or ask your Zoom administrator.
:::

## Step 1: Create a Zoom App {#step-1-creating-your-zoom-app}

<span id="navigate-to-the-zoom-marketplace"></span>

**Sign in to the Zoom Marketplace.**

1. Go to [marketplace.zoom.us](https://marketplace.zoom.us) and click **Sign In** in the top right corner.

   ![The Zoom App Marketplace with the Sign in link highlighted](/img/zoom_integration/step1.png)

2. Sign in with your Zoom account. Zoom takes you to [marketplace.zoom.us/user/build](https://marketplace.zoom.us/user/build).

<span id="create-a-new-app"></span>

**Create the app.**

1. In the top right corner, open the **Develop** list and click **Build App**.

   ![The Develop menu with Build app highlighted](/img/zoom_integration/step2.png)

2. Choose **General App**. This type has the permissions needed to read your cloud recordings.

   ![The window that asks what kind of app to create, with General App highlighted](/img/zoom_integration/step3.png)

3. Click **Create**.
4. Rename the app to "TurboDocx".

   ![The app page with the name TurboDocx typed in the name field](/img/zoom_integration/Step4RenameTurboDocx.png)

<span id="configure-basic-information"></span>
<span id="basic-information-tab"></span>

**Copy the app credentials.**

1. On the **Basic Information** tab, leave the app as **User Managed**.

   ![The Basic Information tab with User-managed selected](/img/zoom_integration/Step5UserManaged.png)

2. Scroll down to **App Credentials** and copy the **Client ID** and **Client Secret**. You need both in Step 3.

   ![The App Credentials section with the Client ID and Client Secret highlighted](/img/zoom_integration/Step6ClientIdAndSecret.png)

:::warning
Treat the Client Secret like a password: never share it publicly or send it by email.
:::

<span id="oauth-information"></span>

**Enter the TurboDocx addresses.**

1. On the same tab, scroll down to **OAuth Information**.
2. In **Redirect URL for OAuth**, enter:

   ```
   https://api.turbodocx.com/oauth/zoom/callback
   ```

3. Under **OAuth Allow List**, add:

   ```
   https://app.turbodocx.com
   ```

   ![The OAuth Information section with the redirect URL and the allow list entry highlighted](/img/zoom_integration/oauth_allowlist.png)

## Step 2: Add the Recording Scope {#configure-scopes}

The scope lets TurboDocx read your cloud recordings.

<span id="scopes-tab"></span>

1. In the left menu, click **Scopes**.

   ![The Zoom app page with Scopes highlighted in the left menu](/img/zoom_integration/NavigateToScopesSection.png)

2. Click **Add Scopes**.

   ![The Scopes page with the Add Scopes button highlighted](/img/zoom_integration/clickaddscopesbutton.png)

3. Search for:

   ```
   List all cloud recordings for a user
   ```

   Or look for the scope with this value:

   ```
   cloud_recording:read:list_user_recordings
   ```

   ![The Add Scopes window with the scope name typed in the search box](/img/zoom_integration/TypeListCloudRecordingsForUser.png)

4. Under "View your recordings", tick the scope with the value `cloud_recording:read:list_user_recordings`.

   ![The Add Scopes window with the recording scope ticked](/img/zoom_integration/SelectScopeandPressDone.png)

5. Click **Done**.

## Step 3: Connect Zoom in TurboDocx {#step-2-configuring-turbodocx}

<span id="-how-to-configure-zoom-in-settings"></span>

1. In TurboDocx, click your **account avatar** at the bottom of the left menu, then click **Settings**.

   ![The account menu with the Settings item highlighted](/img/zoom_integration/GoToSettings.png)

2. In the menu on the left of the Settings page, click **Features and integrations**.

   ![The Settings menu with Features and integrations highlighted](/img/zoom_integration/GoToFeaturesAndIntegrations.png)

3. On the **Zoom** card, click **Configure Zoom**.

   ![The Zoom card with the Configure Zoom button highlighted](/img/zoom_integration/ClickConfigureZoom.png)

4. Paste the **Client ID** and **Client Secret** from your Zoom app.
5. Click **Save Configuration**.

   ![The Zoom Configuration window with the Client ID and Client Secret filled in and the Save Configuration button highlighted](/img/zoom_integration/enterclientidsecretandpresssaveconfiguration.png)

<details>
<summary>Optional: enter the credentials while you fill in a document <small>1 min read</small></summary>

### Set up Zoom from the App Library {#alternative-inline-configuration}

If Zoom isn't set up yet, you can do it the first time you choose it as a source. In the **App Library**, click **Meetings Provider**, then **Zoom**, then **Configure Settings**. Enter the Client ID and Client Secret, and click **Save Configuration**.

</details>

## Step 4: Use a Zoom Transcript {#step-3-using-your-zoom-integration}

<span id="accessing-meeting-transcripts"></span>

1. While you fill in a document, open the **Source** list under a variable and click **Change Resource**.

   ![The Source list open under a variable with Change Resource highlighted](/img/zoom_integration/ChangeResource.png)

2. Click the **App Library** tab, then **Meetings Provider**.

   ![The App Library with the Meetings Provider category highlighted](/img/zoom_integration/MeetingProviders.png)

3. Click **Zoom**.
4. The first time, click **Authenticate with Zoom** and sign in. Allow pop-ups if your browser blocks the window.
5. Pick a meeting from your recent cloud recordings, then click **Continue**.

   ![The list of Zoom transcripts with the meeting name, ID, start time and a preview](/img/zoom_integration/TranscriptsShown.png)

6. In the variable's **Smart Prompt**, type what you want from the meeting, for example "Look through the call and write a Scope based on what we discussed".
7. Click **AI Fill**. On the **Generate Variables with AI** page, click **Continue** instead.

## Troubleshooting

### "No Meetings Found"

There are no cloud recordings with a transcript. Check that your meetings are recorded to the cloud, not to your computer, and that transcription is turned on.

### "Authentication Failed"

The credentials are wrong or the sign-in expired. Check the Client ID and Client Secret, then click **Authenticate with Zoom** again.

### "Permission Denied"

The scope is missing. Check that `cloud_recording:read:list_user_recordings` is added to your Zoom app. See [Step 2](#configure-scopes).

Still stuck? Take a screenshot of any error message, note the step you are on, and contact TurboDocx support.

## Security and Privacy

<span id="how-your-data-is-protected"></span>

- **Sign-in:** the connection uses OAuth 2.0.
- **Access:** TurboDocx only asks to read your cloud recordings.
- **Transfers:** all data transfers are encrypted.

## Best Practices

<span id="for-optimal-results"></span>
<span id="meeting-recording-tips"></span>

- Turn on transcription when you record meetings to the cloud.
- Start recording at the beginning of the meeting.
- Use a good microphone in a quiet room, and avoid talking over each other. Clear audio gives a more accurate transcript.
- Give meetings clear names, so you can find them in the list.
- Review your recordings from time to time and remove the ones you don't need.

<span id="finished"></span>
