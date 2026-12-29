---
title: Build a Template in the Web Editor
sidebar_position: 2.5
description: Build a document template in your browser with the TurboDocx web editor. Add pages, tables, headers and footers, insert variables, download Word or PDF, publish a template and edit it again later.
keywords:
  - web editor
  - build a template in the browser
  - document editor
  - template without word
  - online template builder
  - edit template in browser
  - template drafts
  - template version history
  - document template variables
---

# Build a Template in the Web Editor

The web editor lets you write a document, add variables, and turn it into a template without leaving TurboDocx. You do not need Word or Google Docs. This guide covers building a document, publishing it as a template, editing it later, and getting back to earlier versions.

If you already have a Word file, you can still upload it instead. See [When to build in the browser and when to upload a .docx](#when-to-build-in-the-browser-and-when-to-upload-a-docx) at the end of this page.

## How do I start a document in the web editor?

1. Open **Templates** and click **New Template**.
2. Choose **Build it here**. TurboDocx opens a new document with one blank page.

You can also start from **Templates → Drafts** with the **New document** button, or from **File → New** inside the editor.

The document is a draft from the first moment. It saves as you type, and everyone in your organization can see it in Drafts. The status next to the document name shows **Saved** once your latest changes are stored. If your connection drops, the editor keeps your text on screen and in your browser, and saves it when the connection comes back.

Click the document name at the top to rename it.

## How do I lay out pages, headers and footers?

The editor works in pages, like a word processor.

- **Add, copy or delete a page.** Use the page menu on the page you are working on: **Add a page after**, **Duplicate page**, **Delete page**. Press **Ctrl+Enter** to start a new page at the cursor, or use **Insert → Page break**.
- **Page setup.** **Format → Page setup** sets the page size, orientation, margins and background for the document. A single page can have a setup of its own, for example one landscape page in a portrait document. Open **Page setup** from that page's menu.
- **Header and footer.** Use **Insert → Header** and **Insert → Footer**, or **Format → Header & footer**. You can show or hide each one, use a different first page, and choose where the page number goes (the header, the footer or nowhere).

Documents start at US Letter size with one inch margins. A4 and A3 are available in Page setup.

## How do I add text, tables and pictures?

Use the **Insert** menu, or the quick **Text**, **Image**, **Table**, **Variable** and **Page break** chips that appear on an empty page.

- **Text.** Type directly. The formatting bar has styles (Normal text and Headings), bold, italic, underline, lists, checklists, alignment, line spacing, borders, links and colors.
- **Tables.** **Insert → Table** opens a size grid. Hover to pick the number of rows and columns (up to 20 by 20) and click to insert. A table toolbar then lets you add or delete rows and columns, merge cells and change borders. Clearing a column width sets it back to automatic.
- **Pictures.** **Insert → Image** uploads a picture into the page at the cursor.

Everything you see in the editor is what the Word and PDF downloads contain, including headers, footers, page sizes and tables.

## Which fonts can I use?

The font menu lists these fonts first. They are the fonts our document converter can reproduce exactly, so what you see on screen matches your Word and PDF downloads.

- Arial, Calibri, Helvetica, Inter, Lato, Noto Sans, Open Sans, Poppins and Roboto (sans-serif)
- Cambria, Georgia, Merriweather, Playfair Display, Roboto Slab and Times New Roman (serif)
- Courier New and Courier Prime (monospace)
- Dancing Script (handwriting style)

Sizes are in points. See [Working with Fonts](./Working-with-Fonts.md) for how each Microsoft font is drawn in PDFs.

## How do I insert variables?

Variables are the parts of the document that change each time you generate it, such as a customer name or a date.

1. Type `{` where the value should go. A list of existing variables appears.
2. Pick a variable, or type a new name and choose **Create**. The variable shows up as a chip in the text.
3. Choose **Insert as text** instead if you want what you typed to stay as plain text rather than become a variable.

You can also use the **Variable** chip, **Insert → Variable**, or the **Variables** button on the formatting bar. The Variables panel lists every variable in the document so you can review or change them. Names follow the same rules as in an uploaded template: one word, no spaces. See [How to Create Document Templates](./How-to-Create-a-Document-Template.md).

Typing `{}` with nothing between the braces leaves the two braces as text.

Anything the editor wants you to check before publishing is listed under **Needs attention**. These notes do not block you from creating the template.

## How do I download my document as Word or PDF?

Open **File → Download** and choose **Microsoft Word (.docx)** or **PDF Document (.pdf)**. The file is built from what is on screen, with variables left as `{brackets}`. Use it to check the layout or to share a copy.

**File → Print** prints the pages as they look in the preview, without the editing outlines.

## How do I turn the document into a template?

1. Click **Create Template** at the top right.
2. Confirm the name. A progress window shows each step: saving your latest changes, exporting the document, checking its variables and creating the template. You can cancel while it runs, and nothing is created if you do.
3. When it finishes you see **Template has been created successfully!** and land on the template's page, ready to generate documents.

The draft leaves Drafts once it becomes a template. The template shows the editor icon in your Templates list.

## How do I edit a template I built in the editor?

Templates built in the editor are edited in the editor.

1. Open the template and choose **Edit in editor**. You find it on the template's details page, on the generate page's menu and in the template's settings menu.
2. Make your changes. They save as a draft, marked **Template edit** in Drafts, and your published template stays as it is until you publish.
3. Click **Update Template**. Your edits become the next version of the template, and documents generated from it from then on use the new version.

Because the editor is the one place these templates are edited, **Edit in Word** and **Upload New** are not offered for them.

**Moving a template to a folder.** With the template open in the editor, use **File → Move** to pick the Home Folder or any folder in your organization, without leaving the editor. On a draft that is not yet a template, Move stays grey.

**When it is open somewhere else.** Only one person or tab edits a document at a time. If it is open in another browser tab, the editor shows "This document is open in another tab" and stays read-only. If a teammate has it open, it shows who is editing. Once they close it, the document becomes editable again without you reloading. If Update Template cannot go ahead because someone else is editing, it tells you who.

## Where do I find my drafts?

Go to **Templates → Drafts** in the side menu. A count badge on Drafts shows how many drafts your organization has in progress. Each row shows who created it, who updated it last and when. Select a row to continue, use the search box to find one, or click **New document** to start another.

Open a row's menu (the three dots) to see its **Version history** or to **Delete** it. Version history opens a read-only look at older versions without changing the draft.

## How does version history work?

Open **File → Version history**.

- **Name current version** keeps what you have now under a name you choose, such as "Sent to legal".
- **See version history** lists earlier versions beside a read-only view of the one you pick.
- Opening a version from the list or from a link shows the document read-only with a bar across the top. **Back to current** returns you to your latest text. **Restore this version** asks you to confirm, then makes that version the current one.
- A version's menu also lets you rename it, remove its name or make a copy of it as a new draft.

A template has its own version list too. Restoring an older template version works the same way, and you publish it with **Update Template**.

## When should I build in the browser and when should I upload a .docx?

**Build in the browser when:**
- You are starting from nothing and do not want to open Word.
- The document is mostly text, tables and a few pictures.
- Several people in your organization will edit it, with drafts and version history.

**Upload a .docx when:**
- You already have a Word template that works. Uploading keeps its layout exactly.
- Your document uses a font that is not in the editor's font list. Embed the font in your file, as described in [Working with Fonts](./Working-with-Fonts.md).
- You need a PowerPoint or PDF template. See [How to Create a Presentation Template](./How-to-Create-a-Presentation-Template.md).
- You need signature fields. Adding signature fields to a template built in the browser is not covered in this guide, so start from an uploaded Word or PDF template for signing.
- You want to keep editing in Word or Google Docs.

To upload instead, follow [How to Create a Template](./How-to-Create-a-Template.md).

## Can the assistant edit a template built in the editor?

Yes, for text. Ask the assistant to change wording in an editor template and it shows the change for your approval first. After you approve, it publishes the change as a new template version, labeled **Assistant edit** in version history. If you have that template open in the editor, your draft picks up the change.
