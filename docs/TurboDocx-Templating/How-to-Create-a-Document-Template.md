---
title: How to Create Document Templates
sidebar_position: 2
description: Create document templates for proposals, SOWs, quotes, and contracts. Templates auto-populate with data from CRM systems and integrations.
keywords:
  - document template creation
  - automated proposal generation
  - proposal automation
  - automated sow creation
  - contract template creation
  - zoom to proposal
  - zoom to statement of work
  - zoom to contract
  - meeting to document
  - zoom call documentation
  - meeting follow-up documents
  - zoom transcript to proposal
  - client meeting documentation
  - zoom meeting summaries
  - salesforce to document
  - salesforce proposal generation
  - salesforce quote automation
  - salesforce contract creation
  - crm to document
  - salesforce integration documents
  - automated salesforce proposals
  - salesforce data to contract
  - crm quote generation
  - business integration documents
  - automated document generation
  - data-driven documents
---

# Create Document Templates for Automated Proposals, Contracts & Reports

Write a document once, mark the parts that change with `{brackets}`, and upload it. TurboDocx then fills in those parts for each new proposal, statement of work, quote or contract, from what you type, your Knowledgebase or your connected systems.

<div className="dx-meta">

- **About 5 minutes**, once your document is written
- You need: a document in Word or Google Docs

</div>

:::tip Prefer to build it in your browser?
You can write the document, add variables and publish it as a template without Word. See [Build a Template in the Web Editor](./Build-a-Template-in-the-Web-Editor.md).
:::

## Video Tutorial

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

## Step 1: Mark What Changes {#step-1-create-new-document-template}

1. Open your document in Word, Google Docs or a similar app. It can be new, or one you already use.
2. Replace each part that changes with a name in `{brackets}`. We call this a variable. It can be a single item, such as `{Date}` or `{CustomerName}`, or a whole section, such as `{Scope}`. Find and replace helps in a long document.

![The first page of a Word template with variables such as CustomerName and Date in brackets](/img/how_to_create_a_template/CreatingATemplateDoc1Title.PNG)

![The second page of the template with a variable for the whole Scope section](/img/how_to_create_a_template/CreatingATemplateDoc2Title.PNG)

3. Save the document.

Two rules keep variables working:

- **Use one word.** Don't put spaces inside the `{brackets}`.
- **Give images and rich text their own line.** To check, turn on paragraph marks:

![The paragraph marker tool in the Word and Google Docs toolbars](/img/how_to_create_a_template/paragraphtool.png)

:::note
If a variable has the same name as an entry in your Knowledgebase, TurboDocx fills it in from there.
:::

## Step 2: Upload the Document {#step-2-upload-template-document}

1. In the left menu, under **Documents**, click **Templates**, then **All templates**.
2. In the top right corner, click **New Template**.

![The Templates page with Templates in the left menu and the New Template button highlighted](/img/how_to_create_a_template/newtemp.png)

3. Click **Upload Template** and choose your document, or drag the file onto the card.

![The Create Template page with the Upload Template card highlighted](/img/how_to_create_a_template/step_1.png)

You can also upload a **PDF**, but only to collect signatures: it has no variables and opens on **Prepare & Sign**, where you add signers and place signature fields. See [How to Use a PDF as a Signature Template](/docs/TurboSign/PDF-Signature-Templates).

## Step 3: Check Your Variables {#step-3-your-template-is-created}

When the upload finishes, you see **Template has been created successfully!**. A few seconds later the template opens, ready for your first document.

Check that every variable from your document is listed as a field to fill in. If one is missing, make sure it is in `{brackets}` with no spaces in the name, then upload the file again.

You can add default values and tags later, on the template's details page. Tags make templates and Knowledgebase entries easier to find.

<span id="finished"></span>

## What's Next

- [Create a deliverable](./How-to-Create-a-Deliverable.md): generate your first document from the template. It is also in the **Templates** list.
- [Template Troubleshooting](./Template-Troubleshooting.md): fix variables or images that don't come out right.
