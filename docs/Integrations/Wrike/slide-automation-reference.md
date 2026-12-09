---
title: Wrike Slide Automation Reference
sidebar_position: 9.3
description: Symptoms and fixes for Wrike slide automation, every comment it can post, the limits, and what happens when no engagements match.
keywords:
  - wrike slide automation errors
  - wrike slide automation limits
  - wrike powerpoint comment
  - slide automation failed
  - wrike looping slides limit
  - wrike summary table not found
---

# Wrike Slide Automation Reference

This page lists every symptom, the exact comments and the limits of Wrike slide automation. Use it to look up what you saw.

- To see where each slide gets its data, read [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md).
- To design your Wrike projects and your PowerPoint, read [Slide Automation Patterns](./slide-automation-patterns.md).
- To set it up, follow [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md).

## Symptoms and fixes {#symptoms-and-fixes}

Find what you see in the first column. The exact Wrike comments are listed in the next section.

| What you see | Likely cause | Fix |
| --- | --- | --- |
| No deck appears after you move the parent. | The wrong item was moved, or the status is not the trigger status. An engagement gives a deck of its milestones. | Move the **parent project** into the trigger status. Check the automation's **Trigger Status** and folder. |
| An engagement is missing from the summary. | Its status is in no table. | Add the status to the right table on the template's **Details** page. |
| A summary table stays empty. | The table's tag does not match its alt-text or shape name. | Make them match exactly. |
| Wrike shows "The summary table tag ... was not found". | The summary role is on the wrong slide, or the tag was renamed. | Mark the right slide as the summary slide. Check the tag. |
| The looping slide does not repeat. | The slide is not marked as looping, or **Slide Automation** is off. | Mark the slide. Switch the toggle on in the automation. |
| Engagement slides appear in the wrong order. | The looping slides are not next to each other. | Move them together so they repeat as one block. |
| The same title shows on every engagement slide. | The placeholder is on an ordinary slide. | Move it to the looping slide. |
| Each engagement slide shows the portfolio name. | A looping placeholder is mapped to a parent field. | Map the placeholder to an engagement field. |
| The first table sits under the slide title and covers the first heading. | The slide title is a plain text box, so it was taken for the first table's heading. | Make the title a title placeholder from the layout. Keep the real headings as text boxes. |
| A banner is a block of colour with no text. | The placeholder behind it lost its Wrike field mapping, often after the template was replaced. | Map the placeholder again on the **Details** page. |
| A shape never changes colour. | Its rule lists values the field never has. | Open **Colours & Visibility** and match the values to the field. |
| A shape rule will not save. | The shape is not on a looping slide. | Mark its slide as a looping slide. |
| Rows are missing at the end of a table. | **Continue long tables on extra slides** is off. | Switch it on. |
| The deck is not made, and Wrike has a comment about the inclusion field. | The chosen field is not a Checkbox, or it was deleted. | Pick a Checkbox field, or clear the setting. |
| Wrike says the deck would repeat too many slides. | Looping slides times engagements is over 500. | Use fewer looping slides, or include fewer engagements. |
| A deck has no engagement slides. | No engagement is included. | Tick at least one engagement, or clear the inclusion field. |
| You cannot save statuses or colours. | The template has no active Wrike automation. | Create the automation first, then open the settings again. |

## Which comments can the automation post?

When slide automation cannot build the deck, TurboDocx posts a comment on the Wrike item that triggered it, and no deck is attached. The comment starts with the heading **Slide Automation Failed**, followed by one of the messages below.

Messages that contain a name or a number show it where this page shows `<...>`.

### Slide setup messages

| Comment text | What it means | How to fix it |
| --- | --- | --- |
| `The slide roles for this template are not valid. Open the template and set the summary and looping slides again.` | The saved slide roles on the template could not be read. | Open the template's **Details** page and mark the summary and looping slides again. |
| `The slide roles point at slide <N>, which is not in this template. Open the template and set the summary and looping slides again.` | A saved role points at a slide that is not in the deck. This happens when the template was replaced with a shorter deck, or when the slide is hidden. | Mark the roles again on the **Details** page. Slide numbers count visible slides only. |
| `The summary table tag {<tag>} was not found on slide <N>. Check that the shape is still tagged, or pick the right slide in the template.` | No table on the summary slide carries that tag. The message shows the tag in braces. | Check the table's name or alt-text in PowerPoint, or mark the right slide as the summary slide. |
| `The summary table tags {<tag>}, {<tag>} were not found on slide <N>. Check that the shapes are still tagged, or pick the right slide in the template.` | The same problem for several tags at once. | Same fix, for each tag listed. |
| `A summary slide is configured but none of its tables say which projects belong in them. Open the template's details page, find the table under "Summary slide", and pick the Wrike statuses that route projects into it.` | A summary slide is marked, but no table has statuses yet. | On the **Details** page, choose statuses for each summary table. |
| `A summary table is missing its tag (the alt-text / shape name that marks the table).` | A table setting has no tag. | Open the template's **Details** page and check the tagged tables. |
| `The summary table tag "<tag>" is used more than once. Each table tag must be unique.` | Two summary tables share a tag. | Rename one table in PowerPoint, then upload the template again. |
| `The summary table "<tag>" has no statuses, so no project would ever appear in it. Open the template's details page, find "<tag>" under "Summary slide", and pick its Wrike statuses.` | One table has no statuses. | Choose at least one status for that table. |
| `The Wrike status "<status>" is routed into both the "<tag>" and "<tag>" summary tables. Each status may belong to only one table.` | One status is chosen in two tables. | Remove the status from one of the tables. |
| `The looping slides could not be built, so no deck was attached. Check the placeholders and table settings on the looping slides, then run the automation again.` | Something on the looping slides stopped the build. | Check the placeholders and the table settings on the looping slides. Run the automation again. |
| `No projects matched, and every slide is a looping slide, so the deck would be empty. Tick at least one project, or add a slide that is not a looping slide, then run the automation again.` | No project is included, and every slide in the template repeats. Nothing would be left to attach. | Include at least one project, or add a slide that does not repeat. |
| `This deck would repeat <N> looping slide(s) for <P> projects (<T> slides). The limit is 500 looping slides per deck. Reduce the looping slides or the projects included.` | Looping slides times included projects is over 500. The word "slide" is plural when there is more than one looping slide. | Use fewer looping slides, or include fewer projects. |

### Project selection messages

| Comment text | What it means | How to fix it |
| --- | --- | --- |
| `"<field name>" is a "<type>" field, not a Checkbox. Slide automation can only filter projects by a Checkbox custom field. Update the Project Inclusion field in the webhook's document settings.` | The inclusion field you chose is not a Checkbox field in Wrike. The message names the field and its type. | Pick a Checkbox field in the **Project Inclusion Field**, or clear it. |
| `the configured Project Inclusion field is not a recognized custom field, not a Checkbox. Slide automation can only filter projects by a Checkbox custom field. Update the Project Inclusion field in the webhook's document settings.` | The field no longer exists in Wrike. TurboDocx cannot name it. | Pick a field that exists, or clear the setting. |

In the app, this is the **Project Inclusion Field** in the automation's **Configure action** step. The messages say "webhook's document settings" because that is the exact text Wrike shows. A webhook here is the same thing as the automation.

:::note
In the second message the field name part reads "the configured Project Inclusion field", and the type part reads "not a recognized custom field". The sentence reads awkwardly, but that is exactly what Wrike shows.
:::

### Wrike connection messages

| Comment text | What it means | How to fix it |
| --- | --- | --- |
| `Wrike had a temporary error reading the custom fields. Try again in a few minutes.` | Wrike answered with a temporary error while TurboDocx read the custom field definitions. This only stops the deck when an inclusion field is set. | Run the automation again later. |
| `TurboDocx could not read the Wrike custom fields. Check the Wrike connection for this organization.` | Wrike refused the request, for example because the connection lost access. | Reconnect Wrike for your organization, then run the automation again. |

### A comment that does not stop the deck

| Comment text | What it means | How to fix it |
| --- | --- | --- |
| `Wrike had a temporary error reading the sub-projects. Try again in a few minutes.` | Every attempt to read sub-projects for the looping tables failed. The deck is still attached, but looping tables show tasks only, or stay empty. This comment is plain text, without the **Slide Automation Failed** heading. | Run the automation again later to get the sub-project rows. |

If one project's sub-projects fail to read but others succeed, no comment is posted. That project's looping tables miss their sub-project rows.

### Other failures

Any other unexpected problem posts the general **Automation Failed** comment, which points you to the TurboDocx Admin Panel for details.

## What shows in TurboDocx, not in Wrike?

Some messages appear in TurboDocx when you save a setting. They never reach Wrike.

| Message | What it means | How to fix it |
| --- | --- | --- |
| `Show/hide and highlight rules work on looping slides only. Mark the slide as a looping slide, then save the rule.` | You tried to save a show or hide rule, or a colour rule, on a shape that is not on a looping slide. | Mark the slide as a **Looping slide**, then save the rule again. |
| `Could not save. Please try again.` | A shape or table setting could not be saved. | Try again. |
| `This template has no active Wrike automation yet. Create one first: the configuration is saved against it.` | Table and shape settings are stored on an automation, and the template has none. | Create the Wrike automation first, then open the settings again. |

## What are the limits?

| Limit | Value | When it applies |
| --- | --- | --- |
| Looping slides per template | 20 | When you save the slide roles. |
| Slides repeated per deck | 500 | When the deck is built. Counted as looping slides times included projects, after the inclusion field has filtered the projects. |
| Highest slide number you can mark | 1000 | When you save the slide roles. |
| Pages one summary slide can continue onto | 50 | When the summary continues on extra slides. The limit covers the whole summary slide, all its tables together. Rows past it are dropped and logged. |
| Summary slides per template | 1 | Only one slide can be the summary slide. |
| Summary tables per slide | No fixed limit | Each table needs its own tag and its own statuses. |

## Edge cases

### What happens when no engagements match?

If the inclusion field leaves no engagement, or the parent has no sub-projects:

- The looping slides are **removed** from the deck.
- Every other slide is kept, including the title slide, the summary slide and the closing slide.
- The summary tables are written with no rows.

The one exception is a template where **every** slide is a looping slide. Then nothing would be left, so the automation stops and posts the `No projects matched, and every slide is a looping slide...` comment above.

![A deck with no engagements: the looping slides are removed. The title, agenda, an empty summary slide and the next steps slide remain.](/img/wrike_slide_automation/zero_projects_deck.png)

### What happens to an engagement whose status is in no table?

The engagement gets no summary row. No comment is posted for it. It still gets its looping slides, because looping does not depend on status.

### What happens to a loose task inside the parent?

Everything directly inside the parent counts as an engagement, whether it is a sub-project or a loose task. A loose task is handled like any other engagement:

- It always gets its looping slides, whatever its status.
- It gets a summary row only if its Wrike status is routed to a summary table. A task with a status such as New, which no table lists, gets no row.

So a stray task shows up in the deck even when the summary stays clean. Keep only engagements directly under the parent.

To avoid silently missing engagements, add every status your engagements can have to one of the tables. See [Slide Automation Patterns](./slide-automation-patterns.md#how-do-i-design-statuses-so-the-tables-split-cleanly).

### What does the deck do with each type of Wrike value?

TurboDocx prints the value the way a person would read it in Wrike. These cases are confirmed:

| Wrike value | What the slide shows |
| --- | --- |
| A date | The date, in the automation's date format. |
| A percentage | The number with a percent sign. Example: `50` becomes `50%`. |
| A list or a multi-line description | One paragraph per line, with the bullets and numbers kept, in table cells and in text boxes. |

:::note
A colour rule matches a value against both the text shown in the cell and the raw Wrike value, so a rule written as `50` or as `50%` both work.
:::

A table cell that holds **several** placeholders is filled one placeholder at a time and is not split into paragraphs. Put a list placeholder alone in its cell.

## Related pages

- [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md)
- [Slide Automation Patterns](./slide-automation-patterns.md)
- [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md)
- [Wrike Integration Troubleshooting & FAQ](./troubleshooting.md)
