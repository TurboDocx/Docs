---
title: Working with Fonts
sidebar_position: 4
description: Learn about TurboDocx font support and how to embed custom fonts in your document templates.
keywords: [fonts, typography, embedding fonts, docx, pptx, templates]
---

# Working with Fonts

TurboDocx supports a wide variety of fonts for document generation. This guide covers the fonts available in TurboDocx, how to use them effectively, and how to embed custom fonts in your templates.

## Embedding Fonts in Templates

For documents that require specific fonts not included in TurboDocx's standard collection, you can embed fonts directly in your DOCX or PPTX templates.

### For Microsoft Word (DOCX Templates)

#### Windows
1. Open your template in Microsoft Word
2. Go to **File → Options 
![This is the image for clicking file -> options in Microsoft Word.](/img/embedding_fonts/FileOptions.png)

3. Go to the **Save** tab
4. Under "Preserve fidelity when sharing this document," check:
   - ✅ **Embed fonts in the file**
   - ✅ **Embed only the characters used in the document** (recommended for smaller file sizes)
   - ✅ **Do not embed common system fonts** (optional but recommended)

![This is the image for clicking file -> options in microsoft Word.](/img/embedding_fonts/SaveandEmbedFontsInFile.png)

5. Click **OK**
6. Save your document
7. Upload the updated template to TurboDocx

#### macOS  
1. Open your template in Microsoft Word
2. Go to **Word → Preferences → Save**
3. Under "Preserve fidelity when sharing this document," check:
   - ✅ **Embed fonts in the file**
   - ✅ **Embed only the characters used in the document** (recommended)

4. Click **OK** 
5. Save your document
6. Upload the updated template to TurboDocx

### For Microsoft PowerPoint (PPTX Templates)

#### Windows
1. Open your template in Microsoft PowerPoint
2. Go to **File → Options**
![This is the image for clicking file -> options in Microsoft PowerPoint.](/img/embedding_fonts/pptxFileOptions.png)

3. Go to the **Save** Tab
4. Under "Preserve fidelity when sharing this presentation," check:
   - ✅ **Embed fonts in the file**
   - ✅ **Embed only the characters used in the presentation**

![This is the image for clicking file -> options in Microsoft PowerPoint.](/img/embedding_fonts/pptxSaveandEmbed.png)

5. Click **OK**
6. Save your presentation
7. Upload the updated template to TurboDocx

#### macOS
1. Open your template in Microsoft PowerPoint  
2. Go to **PowerPoint → Preferences → Save**
3. Under "Preserve fidelity when sharing this presentation," check:
   - ✅ **Embed fonts in the file**
   - ✅ **Embed only the characters used in the presentation**

<!-- insert screenshot -->

4. Click **OK**
5. Save your presentation
6. Upload the updated template to TurboDocx

:::tip Pro Tip
Embedding only characters used in the document significantly reduces file size while ensuring your custom fonts display correctly.
:::

## Font Support in TurboDocx

### Fonts installed for PDF generation

When TurboDocx turns a document into a PDF, it draws the text with the fonts installed on our document converter. These are available without embedding anything in your template:

#### Sans-Serif Fonts
- **Poppins** - Modern geometric font, ideal for headings and contemporary designs
- **Lato** - Professional and neutral, excellent for body text and business documents
- **Inter** - Screen-optimized font, perfect for digital documents and small text
- **Roboto** - Clean and readable, Google's system font
- **Open Sans** - Friendly and approachable, widely used in web and print
- **Noto Sans** - Wide language coverage, with Noto Sans CJK SC for Chinese characters

#### Serif Fonts
- **Merriweather** - Elegant and readable, designed for long-form reading
- **Gelasio** - Designed to match Georgia's letter widths
- **Roboto Slab** - Modern slab serif that pairs well with sans-serif fonts
- **Playfair Display** - Stylish display font for headers and decorative text

#### Monospace Fonts
- **Courier Prime** - Clean monospace font for code snippets and technical content

#### Script Fonts
- **Dancing Script** and **Kaushan Script** - Handwriting-style fonts for signatures and accents

### Microsoft fonts and what replaces them

Microsoft fonts are not installed on our converter. TurboDocx swaps each one for an open-source font with the same letter widths where one exists, so line breaks and page counts stay the same.

| Font in your template | Used in the PDF | Same letter widths? |
|---|---|---|
| Arial | Liberation Sans | Yes |
| Helvetica | Liberation Sans | Yes |
| Times New Roman | Liberation Serif | Yes |
| Courier New | Liberation Mono | Yes |
| Calibri | Carlito | Yes |
| Cambria | Caladea | Yes |
| Georgia | Gelasio | Yes |
| Verdana | DejaVu Sans | No |
| Tahoma | DejaVu Sans | No |

:::note Georgia now uses Gelasio
Georgia used to be drawn in Merriweather. It is now drawn in Gelasio, which has Georgia's letter widths, so Georgia documents keep the line breaks and page count they have in Word. Merriweather is still available if you pick it by name.
:::

:::info Font Substitution
Substitution only applies when a font is not embedded in your Document Template. An embedded font is always used as it is. Fonts that are neither embedded nor in the lists above are replaced by a default font, so embed any other font you need.
:::

PDFs from Word templates in the swapped fonts may reflow slightly compared with the same document in Word.

## Troubleshooting Font Issues

### Common Problems and Solutions

**Font not displaying correctly:**
1. Ensure the font is properly embedded in your template
2. Check that you've uploaded the updated template with embedded fonts
3. Verify the font name matches exactly (including spaces and capitalization)

**File size too large:**
- Enable "Embed only characters used in document" option
- Consider using TurboDocx's built-in fonts instead
- Remove unnecessary font variants (bold, italic) if not used

**Font substitution occurring:**
- Check that the font is properly embedded
- Ensure the font license allows embedding
- Verify template was saved after enabling font embedding

### Getting Help

If you encounter font-related issues:
1. Check that your template uses supported fonts
2. Verify font embedding settings are correctly configured
3. Test with TurboDocx's built-in fonts as alternatives
4. Contact support with specific details about the font and document type

:::info Microsoft Support
For detailed instructions on font embedding in Microsoft Office, refer to [Microsoft's official documentation](https://support.microsoft.com/en-us/office/benefits-of-embedding-custom-fonts-cb3982aa-ea76-4323-b008-86670f222dbc).
:::