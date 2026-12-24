---
title: Office Integration
description: Edit TurboDocx templates and deliverables directly in Microsoft Word and PowerPoint with real-time sync and file locking.
keywords:
  - office integration
  - microsoft word
  - powerpoint
  - edit templates
  - real-time sync
  - file locking
  - turbodocx office
---

# Office Integration

Open a template in Word or PowerPoint straight from TurboDocx, edit it, and save. Your changes go back to TurboDocx, and nobody else can edit the template while you work.

<div className="dx-meta">

- **About 2 minutes**, plus your edits
- You need: a Windows computer with Microsoft Word or PowerPoint installed
- A Word (.docx) or PowerPoint (.pptx) template you can edit

</div>

:::note
This feature is in beta and works only with Microsoft Office on Windows. On a Mac, or with Office on the web, [upload an edited file](#edit-without-office-on-windows) instead.
:::

<span id="what-you-can-do"></span>
<span id="supported-applications"></span>
<span id="how-to-use-office-integration"></span>
<span id="common-workflows"></span>
<span id="quick-edit-workflow"></span>
<span id="extended-editing-session"></span>

## Step 1: Open the Template in Office {#opening-a-document}

1. In the left menu, under **Documents**, click **Templates**, then **All templates**.
2. Open the menu of your template and click **Edit Template & Preferences**.
3. On the template's page, click **Edit Template in Word** or **Edit Template in PowerPoint**. On a small screen the button says **Edit Template**.

![A template page with the Edit Template In Word button highlighted](/img/office_integration/edit_in_word.png)

4. If your browser asks for permission to open Office, click **Allow** or **Open**.

Word or PowerPoint opens after a few seconds. You can also start while you fill in a document: open the settings menu and click **Edit in Word** or **Edit in PowerPoint**.

## Step 2: Edit and Save {#while-editing}

1. Edit the template as usual. Track changes, comments and formatting all work.
2. Press **Ctrl+S** often. Each save sends your changes to TurboDocx, and the PDF preview is made again in the background.

<span id="working-offline"></span>
<span id="save-frequently"></span>

Your browser shows **Editing in Progress** while you work, and the template stays locked for other people, also when you take a break. If you lose your connection, you can keep working. Your changes sync when you are back online, so save again then.

## Step 3: Finish Editing {#finishing-your-edits}

1. Save one last time with **Ctrl+S**.
2. Go back to TurboDocx in your browser.
3. Click **I'm Done Editing**.

<span id="template-variable-updates"></span>
<span id="use-im-done-editing-properly"></span>

TurboDocx unlocks the template and reloads it, with any variables you added or changed. Fill in the new ones if they need a default value.

:::warning
After you click **I'm Done Editing**, the file still open in Word or PowerPoint can't be saved to TurboDocx any more. To make more changes, click **Edit Template in Word** again and work in the file that opens.
:::

## What Other Users See

<span id="when-someone-is-editing"></span>
<span id="when-editing-is-complete"></span>
<span id="collaboration-workflow"></span>
<span id="collaboration-etiquette"></span>

While you edit, other people see **Template Currently Being Edited** with your name, and can't change the template. When you click **I'm Done Editing**, the lock is removed and they can edit it, with your latest changes in the preview. Only one person can edit at a time, so finish your session when you are done.

## Edit Without Office on Windows

Edit the file on your computer, then upload it to the same template:

1. On the template's page, click the arrow next to **Edit Template in Word**.
2. Click **Upload DOCX** (or **Upload PPTX**).

![The menu under the arrow next to Edit Template in Word, with Upload DOCX highlighted](/img/office_integration/upload_docx.png)

3. Drop your file in the window, or click it to choose one.

## Which Templates Can't Be Opened in Office?

- **Templates provided by TurboDocx.** Download the template, change it and upload it as a new one.
- **Templates built in the TurboDocx editor.** Click **Edit template** to change them in the editor.

## System Requirements

<span id="computer-requirements"></span>
<span id="browser-requirements"></span>
<span id="office-versions"></span>

| | Works | Notes |
|---|---|---|
| **Windows 10 or 11** | Yes | With a stable internet connection |
| **macOS** | No | [Upload an edited file](#edit-without-office-on-windows) instead |
| **Office 365, 2021 or 2019** | Yes | Installed on your computer |
| **Office Online (web versions)** | No | |
| **Older Office versions** | Not reliably | |
| **Microsoft Edge, Chrome** | Yes | Recommended |
| **Firefox** | Yes | May need setup |

## Troubleshooting

<span id="tips-for-best-results"></span>

### Why won't Word or PowerPoint open? {#office-wont-open-issues}

Office is missing, or your browser is blocking it.

1. Check that Microsoft Office is installed and activated.
2. Allow pop-ups for TurboDocx in your browser.
3. Close all tabs and restart the browser.
4. Try Microsoft Edge or Chrome.
5. Clear your browser's cache and cookies.

### Why can't I save? {#cant-save-issues}

You probably clicked **I'm Done Editing** while the file was still open. Go back to TurboDocx and click **Edit Template in Word** again to get a file you can save.

If you didn't click it, check your internet connection and try again.

### Why is the template locked? {#document-is-locked-messages}

Someone else is editing it. The message shows who. Wait until they click **I'm Done Editing**, or ask them to.

If they don't answer, an administrator can click **Force Unlock Template**.

:::warning
Force unlocking can lose the other person's unsaved changes. They have to start a new editing session or upload their file again.
:::

### Why does Word take so long to open? {#long-delay-when-opening-word}

TurboDocx is processing changes to your variables. This can take 10 seconds or more after you change them. Wait, and don't click the button again.

### What if it still doesn't work? {#getting-help}

Try another template, then another computer, to find out which one causes it. Your administrator can check locks and permissions, and your IT team can check the Office installation and network.
