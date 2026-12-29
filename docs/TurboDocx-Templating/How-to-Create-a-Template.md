---
title: How to Create a Template
sidebar_position: 10
description: Create your first TurboDocx template with {variable} placeholders from Word, PowerPoint or Google Docs, or upload a PDF to collect signatures.
keywords:
  - create template
  - template upload
  - variable placeholders
  - turbodocx template
  - document automation
  - word template
---

Write a document once, mark the parts that change with `{brackets}`, and upload it. TurboDocx then gives you a field to fill in for each of those parts, every time you need the document.

<div className="dx-meta">

- **About 5 minutes**, once your document is written
- You need: a document in Word or Google Docs, or a PowerPoint presentation
- Only collecting signatures? A PDF works too

</div>

:::tip Prefer to build it in your browser?
You can write the document, add variables and publish it as a template without Word. See [Build a Template in the Web Editor](./Build-a-Template-in-the-Web-Editor.md).
:::

## Video Tutorial

This video shows how to create your first template and upload it:

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%'}}>
  <iframe 
    src="https://www.youtube.com/embed/IVzmBtHGunQ?si=8u94sDfO5zEFOxUE" 
    title="YouTube video player" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen
    style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
  ></iframe>
</div>

## Step 1: Mark What Changes {#step-1-create-new-template}

1. Open your document in Word, Google Docs or a similar app. It can be new, or one you already use.
2. Replace each part that changes with a name in `{brackets}`. We call this a variable. It can be a single item, such as `{Date}` or `{CustomerName}`, or a whole section, such as `{Scope}`. Find and replace helps in a long document.

![The first page of a Word template with variables such as CustomerName and Date in brackets](/img/how_to_create_a_template/CreatingATemplateDoc1Title.PNG)

![The second page of the template with a variable for the whole Scope section](/img/how_to_create_a_template/CreatingATemplateDoc2Title.PNG)

3. Save the document.

Two rules keep variables working:

- **Use one word.** Don't put spaces inside the `{brackets}`.
- **Give images and rich text their own line.** To check, turn on paragraph marks:

![The paragraph marker tool in the Word and Google Docs toolbars](/img/how_to_create_a_template/paragraphtool.png)

In a slide deck, each variable goes in its own shape instead. See [Create Presentation Templates](./How-to-Create-a-Presentation-Template.md).

:::note
If a variable has the same name as an entry in your [Knowledgebase](./How-to-Create-a-Knowledgebase-Entry.md), TurboDocx fills it in from there.
:::

## Step 2: Upload the Document {#step-2-upload-template-document}

1. In the left menu, under **Documents**, click **Templates**, then **All templates**.
2. In the top right corner, click **New Template**.

![The Templates page with Templates in the left menu and the New Template button highlighted](/img/how_to_create_a_template/newtemp.png)

3. Click **Upload Template** and choose your document, or drag the file onto the card.

![The Create Template page with the Upload Template card highlighted](/img/how_to_create_a_template/step_1.png)

If you upload a **PDF**, it becomes a signature-only template: it has no variables and opens on **Prepare & Sign**, where you add signers and place signature fields. See [How to Use a PDF as a Signature Template](/docs/TurboSign/PDF-Signature-Templates).

## Step 3: Check Your Variables {#step-3-your-template-is-created}

When the upload finishes, you see **Template has been created successfully!**. A few seconds later the template opens, ready for your first document.

Check that every variable from your document is listed as a field to fill in. If one is missing, make sure it is in `{brackets}` with no spaces in the name, then upload the file again.

You can add default values and tags later, on the template's details page. Tags make templates and Knowledgebase entries easier to find.

<span id="finished"></span>

## What's Next

- [Create a deliverable](./How-to-Create-a-Deliverable.md): generate your first document from the template. It is also in the **Templates** list.
- [Create a Knowledgebase entry](./How-to-Create-a-Knowledgebase-Entry.md): save content you use again and again, so TurboDocx fills it in for you.
- [Template Troubleshooting](./Template-Troubleshooting.md): fix variables or images that don't come out right.
