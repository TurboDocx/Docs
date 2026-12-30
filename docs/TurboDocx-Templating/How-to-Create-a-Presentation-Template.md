---
title: How to Create Presentation Templates
sidebar_position: 3
description: Create PowerPoint presentation templates. Auto-populate with content from meetings, CRM data, project management systems, and integrations.
keywords:
  - powerpoint template creation
  - automated powerpoint generation
  - presentation template design
  - dynamic powerpoint templates
  - presentation automation
  - zoom to powerpoint
  - meeting presentation template
  - meeting content to slides
  - salesforce to powerpoint
  - crm presentation automation
  - data-driven presentations
  - business integration presentations
  - automated slide generation
---

# Create Presentation Templates for Data-Driven Presentations

Build a slide deck once, mark the parts that change with `{brackets}`, and upload it. TurboDocx then fills in those parts for each new presentation, from what you type or from meetings, your CRM and your other connected systems.

<div className="dx-meta">

- **About 5 minutes**, once your slides are designed
- You need: a presentation in PowerPoint (.pptx)
- A plan that includes slide deck templates

</div>

## Video Tutorial

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%'}}>
  <iframe 
    src="https://www.youtube.com/embed/oTN2c3Y9X-Y?si=GdDa2PSFfFMvEQPu&start=41" 
    title="YouTube video player" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen
    style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
  ></iframe>
</div>

## Step 1: Prepare Your Slides {#step-1-create-new-presentation-template}

1. Open your presentation in PowerPoint or a similar app.
2. Design the parts that stay the same on every deck.
3. Delete the content that changes from deck to deck. You put variables there in the next step.

## Step 2: Add Your Variables {#step-2-setting-up-variables-in-slides}

A variable is a name in `{brackets}` that TurboDocx replaces with your content. On a slide, each one goes in its own invisible rectangle:

1. Go to **Insert**, then **Shape**, and choose a rectangle.
2. Draw it where you want the content to go.
3. Click inside the shape and type your variable, such as `{WhatWeHeard}`. Use one word, with no spaces and no other text in the shape.
4. With the shape selected, go to **Shape Format**, then **Align Text**, then **Top**. This keeps the text in the same place on every slide.
5. Set **Shape Fill** and **Shape Outline** to none, so the box is invisible.
6. Change the font color to black, or any color that is easy to read on your slide.
7. Repeat for each variable, then save the presentation.

<span id="example-slide-setup"></span>

For example, a slide with three sections needs three shapes:

| Section on the slide | Variable |
|---|---|
| What we heard | `{WhatWeHeard}` |
| How we can help | `{HowWeCanHelp}` |
| Follow-up questions | `{FollowUpQuestions}` |

## Step 3: Upload the Presentation {#step-3-upload-presentation-template}

1. In the left menu, under **Documents**, click **Templates**, then **All Templates**.
2. In the top right corner, click **New Template**.

![The Templates page with the New Template button highlighted](/img/how_to_create_a_template/newtemp.png)

3. Click **Choose a file** and pick your presentation, or drag the file onto the window.

![The New template window with the Choose a file button highlighted](/img/pdf_signature_templates/02_upload_template.png)

If the page says **Upgrade to Team Plan to upload Slide Deck Templates**, your plan doesn't include PowerPoint templates.

## Step 4: Check Your Variables {#step-4-preview-template}

When the upload finishes, you see **Template has been created successfully!**. A few seconds later the template opens, ready for your first presentation.

Check that every variable from your slides is listed as a field to fill in. If one is missing, make sure it is in its own rectangle shape with no spaces in the name, then upload the file again.

You can add default values and tags later, on the template's details page. Tags make templates and content library entries easier to find.

<span id="finished"></span>

## What's Next

- [Create a deliverable](./How-to-Create-a-Deliverable.md): generate your first presentation from the template. It is also in the **Templates** list.
- [Template Troubleshooting](./Template-Troubleshooting.md): fix variables or images that don't come out right.
