---
title: Working with Fonts
sidebar_position: 4
description: Learn about TurboDocx font support and how to embed custom fonts in your document templates.
keywords: [fonts, typography, embedding fonts, docx, pptx, templates]
---

# Working with Fonts

Your documents use the fonts in your template. If a font isn't one TurboDocx includes, embed it in the template so it displays correctly.

First check [the fonts TurboDocx includes](#font-support-in-turbodocx). If yours is there, you have nothing to do.

## Embedding Fonts in Templates

Turn on font embedding in Word or PowerPoint, save the file, then upload it to TurboDocx again. Embedding only the characters you use keeps the file small.

### For Microsoft Word (DOCX Templates)

#### Windows

1. Open your template in Microsoft Word.
2. Go to **File**, then **Options**.

![The File page in Word with Options highlighted at the bottom left](/img/embedding_fonts/FileOptions.png)

3. Click **Save**.
4. Under **Preserve fidelity when sharing this document**, tick:
   - **Embed fonts in the file**
   - **Embed only the characters used in the document** (recommended, for a smaller file)
   - **Do not embed common system fonts** (optional but recommended)

![The Save page of Word Options with the three font embedding checkboxes highlighted](/img/embedding_fonts/SaveandEmbedFontsInFile.png)

5. Click **OK**.
6. Save your document.
7. Upload the updated template to TurboDocx.

#### macOS

1. Open your template in Microsoft Word.
2. Go to **Word**, then **Preferences**, then **Save**.
3. Under **Preserve fidelity when sharing this document**, tick:
   - **Embed fonts in the file**
   - **Embed only the characters used in the document** (recommended)
4. Click **OK**.
5. Save your document.
6. Upload the updated template to TurboDocx.

### For Microsoft PowerPoint (PPTX Templates)

#### Windows

1. Open your template in Microsoft PowerPoint.
2. Go to **File**, then **Options**.

![The File page in PowerPoint with Options at the bottom left](/img/embedding_fonts/pptxFileOptions.png)

3. Click **Save**.
4. Under **Preserve fidelity when sharing this presentation**, tick **Embed fonts in the file**, then choose **Embed only the characters used in the presentation**.

![The Save page of PowerPoint Options with the font embedding settings highlighted](/img/embedding_fonts/pptxSaveandEmbed.png)

5. Click **OK**.
6. Save your presentation.
7. Upload the updated template to TurboDocx.

#### macOS

1. Open your template in Microsoft PowerPoint.
2. Go to **PowerPoint**, then **Preferences**, then **Save**.
3. Under **Preserve fidelity when sharing this presentation**, tick:
   - **Embed fonts in the file**
   - **Embed only the characters used in the presentation**
4. Click **OK**.
5. Save your presentation.
6. Upload the updated template to TurboDocx.

For more detail, see [Microsoft's guide to embedding fonts](https://support.microsoft.com/en-us/office/benefits-of-embedding-custom-fonts-cb3982aa-ea76-4323-b008-86670f222dbc).

## Font Support in TurboDocx

You can use the fonts below without embedding them.

### PDF Generation (TurboSign)

<span id="sans-serif-fonts"></span>
<span id="serif-fonts"></span>
<span id="monospace-fonts"></span>

| Font | Type | Good for |
|---|---|---|
| **Poppins** | Sans-serif | Headings and modern designs |
| **Lato** | Sans-serif | Body text and business documents |
| **Inter** | Sans-serif | Digital documents and small text |
| **Roboto** | Sans-serif | Clean, readable text |
| **Open Sans** | Sans-serif | Web and print |
| **Merriweather** | Serif | Long documents |
| **Roboto Slab** | Slab serif | Pairing with sans-serif fonts |
| **Playfair Display** | Serif | Headers and decorative text |
| **Tinos** | Serif | Traditional documents, as an alternative to Times New Roman |
| **Courier Prime** | Monospace | Code and technical content |

### System Fonts

If your template uses one of these fonts and doesn't embed it, TurboDocx replaces it with an open-source font so it looks the same everywhere:

| Font in your template | Replaced with |
|---|---|
| Arial, Helvetica | Roboto |
| Times New Roman | Tinos |
| Georgia | Merriweather |
| Calibri | Carlito |
| Cambria | Caladea |

## Troubleshooting Font Issues

<span id="common-problems-and-solutions"></span>

### Why doesn't my font display correctly?

The template you uploaded probably doesn't have the font embedded.

1. Check that embedding is on, and that you saved the template after you turned it on.
2. Upload the saved template again.
3. Check that the font name matches exactly, including spaces and capital letters.

### Why was my font replaced with another one?

It isn't embedded, or its license doesn't allow embedding. Check both, then save and upload the template again. If the license doesn't allow it, use a font TurboDocx includes.

### Why is my file so large?

Embedded fonts add to its size. Turn on **Embed only the characters used in the document**, and remove bold or italic versions you don't use. You can also switch to a font TurboDocx includes.

<span id="getting-help"></span>

If the font still looks wrong, contact support with the font name and the document type.
