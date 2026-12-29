---
title: Brand Identity
sidebar_position: 1
description: Configure your organization's brand identity including colors, typography, and styling for consistent document generation.
keywords: [brand identity, colors, typography, fonts, logo, styling, templates, organization branding]
---

# Brand Identity

Upload your logo once and set the colors and text sizes your documents use. TurboDocx applies them to the content TurboDocx AI writes.

<div className="dx-meta">

- **About 5 minutes**
- You need: administrator access to your TurboDocx organization
- Your logo as a PNG or JPG, 200x200px or larger. Color hex codes help, but TurboDocx can take the colors from your logo.

</div>

<span id="why-brand-identity-matters"></span>
<span id="prerequisites-checklist"></span>
<span id="overview"></span>

:::note
Brand Identity sets colors and sizes for the whole organization. To use a specific desktop font in one template, see [Working with Fonts](./Working-with-Fonts.md).
:::

<span id="quick-start"></span>
<span id="detailed-configuration-optional"></span>
<span id="choose-your-configuration-approach"></span>
<span id="accessing-brand-identity-settings"></span>

## Step 1: Open the Brand Settings {#step-1-access-brand-settings}

1. Click your account avatar, then click **Settings**.
2. In the menu on the left, under **Documents**, click **Branding and formatting**.

A live preview shows a sample document with your logo, headings, text and a table. It sits beside the settings on wide screens and below them on smaller ones.

<span id="logo-upload--save"></span>

## Step 2: Upload Your Logo

1. Under **Organization Logo**, click the logo area and pick your file, or drag the file onto it. TurboDocx takes your brand colors from it, which can take a few moments.
2. Click **Save Changes**.

![The Branding and formatting page with the Organization Logo upload area highlighted](/img/brandidentity/LogoUpload.png)

A high-resolution PNG with a transparent background gives the best colors. Square or horizontal logos usually work better than vertical ones.

<span id="automatic-color-extraction"></span>
<span id="using-the-preview-panel"></span>

## Step 3: Check Your Colors {#brand-colors}

Under **Brand Colors**, compare the colors with your brand guidelines. If they match, go to the next step.

![The Brand Colors section with seven color swatches, next to the live preview](/img/brandidentity/BrandColorsandPreview.png)

<span id="manual-color-override"></span>

To change a color:

1. Click its swatch.
2. Pick a new color or type its hex code. To copy a color from anywhere on your screen, click the eyedropper instead.
3. Click **Save Color**. The preview updates as you go.
4. When all colors are right, click **Save Changes**.

| Color | Taken from your logo |
|---|---|
| **Primary** | Yes |
| **Secondary** | Yes |
| **Accent** | Yes |
| **Body Text** | No, it starts black |
| **Table Header Text** | No, it is black or white, whichever reads better on the header |
| **Table Header Background** | Yes, your primary color |
| **Table Subheader Background** | Yes, your secondary color |

Keep enough contrast between text and its background, and check it in the preview.

<span id="typography--font-configuration"></span>
<span id="quick-setup-options"></span>

## Step 4: Choose Text Sizes {#step-3-apply-quick-typography}

1. Under **Typography, Font Sizes, and Previews**, find **Quick Setup**.
2. Click a preset. The preview shows the new sizes.
3. Click **Save Changes**.

![The Quick Setup buttons Small, Normal (Default) and Large highlighted](/img/brandidentity/QuickSetupFonts.png)

| Preset | Heading 1 | Heading 2 | Heading 3 | Body text |
|---|---|---|---|---|
| **Small** | 14pt | 12pt | 11pt | 10pt |
| **Normal (Default)** | 16pt | 13pt | 12pt | 12pt |
| **Large** | 20pt | 16pt | 14pt | 14pt |

A preset also sets the text sizes in tables.

<span id="-youre-done"></span>

Content that TurboDocx AI writes from now on uses your colors and sizes. Saved changes can take up to 30 seconds to be processed.

<details>
<summary>Optional: set each heading and the body text yourself <small>2 min read</small></summary>

### Granular Typography Adjustments

Under the presets, open a section and set the size and color of each item:

<span id="headings-h1-h2-h3"></span>

- **Headings (1-3)**: Heading 1, Heading 2 and Heading 3.
- **Body Text**: the standard text of your documents. 11 to 12pt in a dark color reads well.

<span id="body-text-configuration"></span>

![The Headings (1-3) section open and highlighted, with a size and color for each heading](/img/brandidentity/HeadingConfig.png)

Keep Heading 1 larger than Heading 2, and Heading 2 larger than Heading 3. To undo a color, open it and click **Reset to Default**. Then click **Save Changes**.

</details>

<span id="table-styling-configuration"></span>

<details>
<summary>Optional: style your tables <small>2 min read</small></summary>

### Style your tables

<span id="table-background-colors"></span>
<span id="header--subheader-styling"></span>
<span id="border--text-styling"></span>
<span id="table-preview"></span>

Open **Tables (Header/Body/Border)**:

- **Table Background Colors** sets the **Header Background** and the **Subheader Background**.
- **Table Border Color** sets the borders and the lines between cells.
- **Table Header**, **Table Subheader** and **Table Body** each have a text size and color.

![The Tables section open and highlighted, with a preview of the table](/img/brandidentity/TableSetup.png)

Check in **Complete Table Preview** that the text is easy to read on each background, then click **Save Changes**. If people print your documents, choose colors that print well.

</details>

<span id="advanced-configuration-tips"></span>
<span id="color-consistency"></span>
<span id="typography-hierarchy"></span>
<span id="template-integration"></span>
<span id="immediate-next-steps"></span>
<span id="building-your-document-workflow"></span>
<span id="integration-opportunities"></span>

## What's Next?

- Create a document with TurboDocx AI to see your branding in it.
- [Create a template](./How-to-Create-a-Template.md) that uses your branding.
- [Add content library entries](./How-to-Create-a-Knowledgebase-Entry.md) to fill your documents automatically.

## Troubleshooting

### Why won't my logo upload? {#problem-logo-wont-upload}

It must be a PNG or JPG of 16 MB or less. Convert or compress the file and try again.

### Why are the colors from my logo wrong? {#problem-colors-arent-extracting-well}

A logo with one color or low contrast gives little to work with. [Set the colors yourself](#brand-colors), or upload a higher resolution logo.

### Why don't I see my changes? {#problem-changes-not-appearing}

Check that you clicked **Save Changes**, wait 30 seconds, then create a test document with TurboDocx AI. If the preview doesn't change either, refresh the page and try again.

### Why doesn't a template use my branding? {#template-application-issues}

Brand settings style the content TurboDocx AI writes, such as formatted text and tables it fills into a variable. Everything else in your Word or PowerPoint template keeps its own colors, sizes and fonts, so change those in the file.

### Why is the font different from my brand font? {#getting-help}

TurboDocx uses the font found in the template by default. To use a custom font, [embed it in the template](./Working-with-Fonts.md).
