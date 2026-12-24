---
title: Template Troubleshooting
sidebar_position: 7
description: "Fix common TurboDocx template issues: broken variables, formatting problems, unsupported image formats and placeholder errors, with video walkthroughs."
keywords:
  - template troubleshooting
  - broken variables
  - formatting issues
  - placeholder errors
  - turbodocx support
  - template fix
  - image not supported
  - supported image formats
  - png jpeg only
---

# Template Troubleshooting

When a variable doesn't fill in or an image is missing, the cause is usually its name, its place on the line, or the image format. Check these in order.

<span id="quick-troubleshooting-steps"></span>
<span id="1-check-variable-naming"></span>
<span id="2-verify-line-placement"></span>
<span id="3-use-paragraph-markers"></span>
<span id="4-check-your-image-formats"></span>
<span id="6-test-your-template"></span>

1. [The name is one word](#1-variable-naming-rules), with no spaces: `{CustomerName}`.
2. [Images, rich text, sections and variable stacks are on their own line](#2-variables-must-be-on-their-own-line).
3. [Images are PNG or JPEG](#4-images-must-be-png-or-jpeg).
4. [In a presentation, each variable is in its own rectangle shape](#5-for-presentation-templates).

After each fix, [create a deliverable](./How-to-Create-a-Deliverable.md) to test the template. If it still fails, test with simple text variables first, then add the complex ones back.

## Video Tutorial

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%'}}>
  <iframe 
    src="https://www.youtube.com/embed/oTN2c3Y9X-Y?si=GdDa2PSFfFMvEQPu" 
    title="YouTube video player" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen
    style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
  ></iframe>
</div>

## Common Variable Issues

### Why isn't my variable recognized? {#1-variable-naming-rules}

Its name probably has a space. A variable name must be one word inside the `{brackets}`.

| Works | Doesn't work |
|---|---|
| `{CustomerName}` | `{Customer Name}` |
| `{ProjectDate}` | `{Project Date}` |
| `{ScopeSection}` | `{Scope Section}` |

Use descriptive names, such as `{ProjectStartDate}` instead of `{Date}`, and write them the same way in every template.

### Why is my image missing or my formatting gone? {#2-variables-must-be-on-their-own-line}

The variable shares its line with other text. Sections, images, rich text and variable stacks each need their own line.

If one of them sits inside a sentence, TurboDocx still generates the document and prints the value as plain text instead:

- A variable stack prints its entries as plain lines, one per line, without paragraph formatting.
- An image is left out.
- Rich text or HTML prints its words without formatting.

When you open a template that has a stack inside a sentence, the template details page and the Generate page show a notice, for example `{Terms} is inside a sentence`. Move the placeholder onto its own line in the template and upload the file again, and the stack prints as paragraphs. You cannot turn a placeholder into a stack while it shares its line with other text, and a select that offers an image or rich text option has the same rule.

#### Examples: How to Format Variables Correctly

Leave a blank line above and below the variable.

**Doesn't work:** the variable is mixed with other text.

```text
Proposal Section: {ProposalSection}, If you have any questions about the proposal...

Photo: {HeadshotImage}, Alex Smith, CEO
```

**Works:** the variable is on its own line.

```text
Proposal Section:

{ProposalSection}

If you have any questions about the proposal...
```

```text
Photo:

{HeadshotImage}

Alex Smith, CEO
```

### How do I check that a variable is on its own line? {#3-use-paragraph-markers-to-debug}

Turn on paragraph marks to see hidden spaces and line breaks:

- **Microsoft Word:** click the paragraph icon (¶).
- **Google Docs:** go to **View**, then **Show non-printing characters**.

![The paragraph marker tool in the Word and Google Docs toolbars](/img/how_to_create_a_template/paragraphtool.png)

In the picture below, `{CustomerName}` is plain text, so it can sit inside a paragraph. `{Scope}` will hold a chart in rich text, so it has its own line, with a paragraph mark at the end.

![A document with paragraph marks on: CustomerName inside a paragraph and Scope on its own line](/img/additional_information/ptoolexample.png)

### Why does my document say "Image not supported"? {#4-images-must-be-png-or-jpeg}

The image isn't a PNG or JPEG. A document or presentation can only hold those two formats, so TurboDocx puts a short message in place of any other:

```
[Image not supported: SVG — use PNG or JPEG (diagram.svg)]
```

The message gives the format that wasn't accepted, what to use instead, and the file name, so you can find it among many images.

**Formats that get replaced with the message:** SVG, GIF, WebP, BMP, TIFF, HEIC, AVIF and ICO.

**How to fix it:** open the image in any editor, save it as PNG or JPEG, replace it in your variable and generate again. For logos and diagrams saved as SVG, export at 2x the size you need to keep them sharp.

:::note
The rich text editor still shows SVG, GIF and WebP images, because your browser can display them. An image can look right while you edit and be replaced in the finished document.
:::

### Why don't variables work in my presentation? {#5-for-presentation-templates}

Put each variable in its own rectangle shape, not in a text box. Give the shape no fill and no outline so it is invisible. See [How to Create Presentation Templates](./How-to-Create-a-Presentation-Template.md).

<span id="need-more-help"></span>

## Related Guides

- [Create a document template](./How-to-Create-a-Document-Template.md) in Word or Google Docs.
- [Create a presentation template](./How-to-Create-a-Presentation-Template.md) in PowerPoint.
- [Create a deliverable](./How-to-Create-a-Deliverable.md) from a template.
