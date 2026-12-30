---
title: How to Create a Deliverable
sidebar_position: 6
description: Create your first TurboDocx deliverable by combining templates with content library entries to generate professional documents automatically.
keywords:
  - create deliverable
  - document generation
  - turbodocx deliverable
  - template variables
  - content library
  - generate documents
---

Pick a template, fill in its variables and generate a finished document. We call that document a deliverable. You can then download it, save it to your cloud storage or send it for signature.

<div className="dx-meta">

- **About 5 minutes**
- You need: [a template](./How-to-Create-a-Template.md)
- Helpful: [Content library entries](./How-to-Create-a-Knowledgebase-Entry.md) for content you reuse

</div>

## Step 1: Choose a Template {#step-1-getting-to-and-selecting-your-deliverable}

1. In the left menu, under **Documents**, click **Templates**, then **All Templates**.
2. Click the template you want. If you have many templates or folders, use the search box, or its **Filter** and **Sort** menus, to find it.

![The Templates page with Templates in the left menu and one template highlighted](/img/how_to_create_a_deliverable/step_1.png)

The template opens with a preview of the document and its variables as fields to fill in. Check that it is the right document and that every variable is there.

If you are on the template's details page instead, click **Create Deliverable** in the top right corner to get to the same place.

![The template details page with the Create Deliverable button highlighted in the top right corner](/img/how_to_create_a_deliverable/step_2.png)

## Step 2: Fill In the Variables {#step-2-creating-your-deliverable}

<span id="simple-text-entries"></span>

On the **Template Variables** tab, click a field and type. The text takes its formatting from the template, so for a name or a project title this is all you do.

![The CustomerName and ProjectName fields filled in with plain text](/img/how_to_create_a_deliverable/step_6.png)

<span id="advanced-entries"></span>

For anything else, click the three dots in the field and choose an option:

| Option | Use it to |
|---|---|
| **Lookup** | Insert a saved entry from your content library or a template folder |
| **Text Editor** | Add formatted text or a table |
| **Image** | Add a picture |
| **Create Variable Stack** | Put several entries in one variable |
| **Date** | Pick a date from a calendar |
| **Disable Variable** | Leave the variable out of this document |

![The menu of the CustomerLogo variable, opened from its three dots and highlighted](/img/how_to_create_a_deliverable/step_10.png)

**Text Editor**, **Image** and **Create Variable Stack** need the variable to be alone on its own line in the template, or in its own shape on a slide. If one of them is grayed out, click it to see why.

<details>
<summary>How to insert a content library entry <small>1 min read</small></summary>

### Lookup

1. Click the three dots, then **Lookup**. A window lists your saved entries. To see only shared entries, click the **Content Library** tab. For entries saved in a template folder, click **Folders**, then the folder.
2. Scroll to the entry, or search for a word in its name, tags or content. To check a larger entry first, click the eye icon beside it.
3. Click **Select**. If an entry has an info icon instead, it does not fit in this variable. Click the icon to see why.

![The list of content library entries with the search box, a preview icon and a Select button highlighted](/img/how_to_create_a_deliverable/step_20.png)

You can still change the text for this document. Click the field to edit plain text. For other content, click the pencil and paper icon.

If the entry has variables of its own, fill those in too. See [Subvariables](./Additional-Information.md#subvariables).

</details>

<details>
<summary>How to add an image <small>1 min read</small></summary>

### Image

1. Click the three dots, then **Image**.
2. Drop your picture on the window, or click it to choose a file. It must be a JPEG or PNG. Keep it under 5 MB.

![The image upload window with the area to drop a picture highlighted](/img/how_to_create_a_deliverable/step_img.PNG)

</details>

<details>
<summary>How to add formatted text or a table <small>1 min read</small></summary>

### Text Editor {#rich-text}

1. Click the three dots, then **Text Editor**.
2. Write your content. The toolbar has text styles, colors, tables and more.
3. Click **Save**.

![The text editor with a formatted table and the Save button highlighted](/img/how_to_create_a_deliverable/step_24.png)

</details>

<details>
<summary>How to add a date <small>1 min read</small></summary>

### Date

1. Click the three dots, then **Date**.
2. Pick the day in the calendar.

![The calendar open above the Date variable and highlighted](/img/how_to_create_a_deliverable/date.png)

</details>

<span id="variable-stack-and-disable-variable"></span>
<span id="variable-stack"></span>

**Put several entries in one variable.** Click the three dots, then **Create Variable Stack**. Click the plus button to add an entry, up to 10, and the minus button to remove one. Each entry can be text, an image or a content library entry. Presentations don't have this option.

![A variable stack with two entries, with its minus and plus buttons highlighted](/img/how_to_create_a_deliverable/step_vs.PNG)

:::note A stack needs its own line in the template
Like an image, a variable stack must sit alone on its own line (its own paragraph) in the template. A stack placed inside a sentence, such as `Terms: {Terms}`, cannot print as paragraphs, so the document prints its entries as plain lines instead: images are left out and formatting is lost.

When a template has a stack in a sentence, the template details page and the Generate page show a notice, `{Terms} is inside a sentence`. Put the placeholder on its own line in the template to print the entries as paragraphs. A stack that is already alone on its line is not affected.
:::

<span id="disable-variable"></span>

**Leave a variable out.** Click the three dots, then **Disable Variable**. The variable no longer needs content and is not included in the document. To bring it back, click the round arrow that replaced the three dots.

## Step 3: Generate the Deliverable {#step-3-generate-deliverable}

1. In the top right corner, click **Generate Deliverable**.
2. Click **Confirm**.

![The Generate new deliverable window with the Confirm button and the Generate Deliverable button highlighted](/img/how_to_create_a_deliverable/step_29.png)

If the button is grayed out, point at it to see what is missing. Every variable needs content, unless you disabled it.

:::note Need it signed too?
Open the **Signatures** tab next to **Template Variables**, add your signers and place their signature fields. The button then reads **Generate and Sign**: it creates the deliverable and sends it for signature in one go. To reuse those signers and fields next time, save them to the template. See [How to Save a Signature Setup on a Template](/docs/TurboSign/Signature-Setups-on-Templates).
:::

## Step 4: Export the Deliverable {#step-4-export-deliverable}

After you confirm, a preview of your deliverable opens. If you sent it for signature, the **Signatures** list opens instead.

1. Check the preview.
2. In the top right corner, click **Export**.
3. Choose **Download PDF**, **Download File** for the editable document, or a cloud storage option such as **Save To Google Drive**.

![The deliverable preview with the Export button highlighted and its menu open](/img/how_to_create_a_deliverable/step_35.png)

To find the document again later, go to **Documents** in the left menu, then **Deliverables**, then **Completed**.

<span id="finished"></span>

## What's Next

- [Create a content library entry](./How-to-Create-a-Knowledgebase-Entry.md): save content you type often, so it fills in by itself.
- [Get a document signed](/docs/TurboSign/Setting-up-TurboSign): send a finished deliverable for signature.
- [Template Troubleshooting](./Template-Troubleshooting.md): fix variables or images that don't come out right.
