---
title: Wrike Slide Automation Patterns for Professional Services
sidebar_position: 9.2
description: Recommended ways to structure Wrike projects and PowerPoint templates for slide automation, with do's and don'ts, slide order patterns, long tables, colour rules and a fix list for common mistakes.
keywords:
  - wrike slide automation patterns
  - wrike portfolio status deck
  - wrike professional services reporting
  - wrike looping slides best practice
  - wrike summary table statuses
  - wrike powerpoint template design
---

# Wrike Slide Automation Patterns for Professional Services

A status deck is only as good as the two things behind it: how your Wrike projects are organised, and how your PowerPoint is drawn. This page gives you proven structures for both, so a professional services team can produce a client or portfolio deck with one status change.

Read [How Slide Automation Builds a Deck](./slide-automation-how-it-works.md) first if the words **summary slide** and **looping slide** are new to you. To set it up, follow [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md).

:::note
Every name in the examples, such as "Q4 Client Portfolio", "Website Redesign" and "Globex", is a made-up example. The Wrike screenshots show a small example workspace built to match this page, and the slide images come from the same example. Use your own names.
:::

## Looping slides in one minute

- Mark every slide that should repeat as a **Looping slide**. Slides that sit next to each other repeat together, as one block for each project.
- A placeholder on a looping slide shows **that project's** value. On any other slide it shows the **parent's** value.
- The summary slide has one row for each project, grouped into tables by Wrike status. There is one summary slide for each template.
- Looping slides times projects must be 500 or fewer, and you can mark at most 20 looping slides.
- Slides you do not mark are ordinary. They are filled once and kept as drawn.

In this page, a **project** means a Wrike project or folder directly under the parent. Tasks placed directly in the parent count too (see the table below).

<br/>

## Part 1: Structure your Wrike projects

### What is the best Wrike structure for a status deck?

Use **one parent project that holds one sub-project for each engagement**. The parent triggers the automation. Its children become the rows and the repeated slides.

```mermaid
flowchart TD
    P["Q4 Client Portfolio<br/>(parent project, trigger status here)"]
    P --> A["Website Redesign<br/>Completed"]
    P --> B["ERP Rollout<br/>In Progress"]
    P --> C["Data Migration<br/>In Progress"]
    P --> D["Mobile App Launch<br/>Planned"]
    A --> A1["Milestone 1"]
    A --> A2["Milestone 2"]
```

This is what it looks like in Wrike. The parent holds four sub-projects, each with its own status.

![Wrike table view of the Q4 Client Portfolio project, with the project name and its four sub-projects highlighted](/img/wrike_slide_automation/wrike_01_portfolio_subprojects.png)

Why this works:

- **The parent is the deck.** Its name and report date fill the title slide once.
- **Each sub-project is one engagement.** It gets one row in the summary and one set of looping slides.
- **Milestones sit one level lower.** They can fill a table on that engagement's slide, one row each.

![Wrike item card for Website Redesign, with its two milestone sub-projects highlighted](/img/wrike_slide_automation/wrike_09_milestone_subprojects.png)

#### Pattern A: Portfolio parent with one sub-project per engagement

Use this when you report on many engagements at once.

| Wrike item | Becomes | Example |
| --- | --- | --- |
| Parent project | The deck, and the title slide values | "Q4 Client Portfolio" |
| Sub-project | A summary row and one copy of the looping block | "Website Redesign" |
| Sub-project of a sub-project | A row in a looping table, when that table reads sub-projects | "Milestone 1" |

#### Pattern B: One engagement, many phases

Use this for a single large client. The parent is the engagement, and each sub-project is a phase.

| Wrike item | Becomes | Example |
| --- | --- | --- |
| Parent project | The deck, and the title slide values | "Website Redesign (phases)" |
| Sub-project | A phase slide | "Discovery", "Build", "Handover" |

The summary slide then reads as a phase tracker, and the looping slide becomes a phase page.

![Wrike table view of one engagement with its three phases highlighted: Handover, Build and Discovery](/img/wrike_slide_automation/wrike_05_pattern_b_phases.png)

#### Pattern C: Clients as parents

Use this when each client has its own deck. Make one parent project for each client, with that client's engagements as its sub-projects. Each deck then reads one client only.

![Wrike table view of a folder holding two client parents, Initech and Globex, each expanded to show its own engagements](/img/wrike_slide_automation/wrike_06_pattern_c_clients.png)

Do not put every client under one parent and hide the rest by hand. Use the **Project Inclusion Field** (below) only to leave a few items out.

#### Which slide order suits which Wrike pattern?

| Wrike pattern | Slide order that suits it | Why |
| --- | --- | --- |
| **A: Portfolio parent** | **Portfolio review** or **Status pack**: Title, Summary, Looping block | The summary is the rollup across engagements, and the looping block is one engagement each. |
| **B: One engagement, many phases** | Title, Summary, Looping block (one phase page each) | The summary reads as a phase tracker, and each phase gets its own page. |
| **C: Clients as parents** | **Client pack**: Title, Looping block, Summary, Next steps | Each deck is one client, so lead with the engagements and end with the rollup. |

The slide orders are described in Part 2.

### How do I design statuses so the tables split cleanly?

The summary tables route each project by its **Wrike status**. Design your statuses first, then draw the tables to match.

A good split for professional services is three tables:

| Table on the slide | Statuses you route into it |
| --- | --- |
| **Delivered** | Completed, Accepted, Closed |
| **In flight** | In Progress, Build, Review |
| **Pipeline** | Planned, Proposed, On Hold |

In Wrike, set each sub-project's status from one workflow. This example workflow, "Client Portfolio", has the statuses Proposed, Planned, In Progress, Create Status Deck and Completed.

![Wrike table view with the Status column highlighted: Planned, In Progress, In Progress and Completed](/img/wrike_slide_automation/wrike_02_statuses.png)

The tables then split the projects like this.

![The summary slide with three tables: Delivered, In flight and Pipeline](/img/wrike_slide_automation/summary_three_tables.png)

Follow these rules:

- **Give every status a table.** A project whose status is in no table is left out of the summary, and no comment tells you.
- **Use each status in one table only.** Otherwise a project could appear twice, and TurboDocx refuses to run.
- **Use the same names across workflows.** Matching is by status **name**, ignoring capital letters. "In Progress" in two workflows is the same rule.
- **Review the list when a workflow changes.** A new status needs a home.

### What should I do and not do in Wrike?

| Do | Don't | Why |
| --- | --- | --- |
| Use one parent project for each deck. | Don't spread one report over several unrelated parents. | The deck reads the direct children of one parent. |
| Keep only engagements directly under the parent. | Don't leave loose tasks in the parent. | Tasks placed directly in the parent are treated like projects. Each one gets its own summary row and its own looping slides. |
| Give every engagement a clear, short name. | Don't use long names with dates and codes. | The name prints in headings and table cells, and long names wrap and overflow. |
| Use a **Checkbox** field to include or leave out an engagement. | Don't change an item's status just to hide it. | Status is for routing. Hiding by status drops it from the summary but not from the looping slides. |
| Create a **dedicated trigger status**, for example "Create Status Deck". | Don't trigger on a status that people use in daily work. | The deck would be rebuilt every time someone moves a project through that status. |
| Narrow the trigger with **Folder Level** scope. | Don't use **Account Level** scope for a deck. | Any project in the account that reaches the status would run the automation. |
| Map custom fields to placeholders once, on the template. | Don't type the same values into slides by hand. | The deck stays correct when Wrike changes. |
| Write lists as real bullets or numbers in the description. | Don't use dashes or spaces to fake a list. | Real lists keep their bullets, nesting and numbering on the slide. |
| Keep statuses to a small, named set. | Don't invent a status for each project. | Each status must be routed into one table. |

This is the loose-tasks mistake in Wrike. The two tasks have no place in a status deck, yet each would get a summary row and its own looping slides.

![Wrike table view of a portfolio that holds two sub-projects and two loose tasks, with the tasks highlighted](/img/wrike_slide_automation/wrike_08_loose_tasks.png)

#### How do I include only some engagements?

Add a Wrike **Checkbox** custom field, for example "Include in report". Then choose it as the **Project Inclusion Field** in the automation. Only projects with the box ticked appear, in the summary and in the looping slides.

In this example, "Mobile App Launch" has the box cleared, so it is left out of the deck.

![Wrike table view with the Include in report checkbox column highlighted: one box cleared and three ticked](/img/wrike_slide_automation/wrike_03_inclusion_checkbox.png)

- This field is **optional**. Leave it blank to include every direct child.
- If you choose a field, it must be a **Checkbox**. A field that was deleted or changed in Wrike stops the deck, and Wrike gets a comment. See the [reference](./slide-automation-reference.md).

#### How do I map custom fields to placeholders?

Map each placeholder in the template to a Wrike field. See [Static Field Mapping](./field-mapping.md). Two habits help:

- Use the same placeholder name for the same fact everywhere, such as `{client_name}`.
- Map once on the template. Every automation that uses the template then shares the mapping.

In this example, "Client" and "Owner" are text custom fields on each sub-project. They fill the Client and Owner cells in the summary and on the looping slide.

![Wrike table view with the Client and Owner custom field columns highlighted](/img/wrike_slide_automation/wrike_04_custom_fields.png)

The position of a placeholder decides whose value it shows: the **parent's** on ordinary slides, **each project's** on looping slides.

#### How do I make a description print as a list?

Write the description in Wrike with real bullets or numbers. Put the placeholder **alone in its cell or text box** in PowerPoint. TurboDocx then writes one line for each item and keeps the bullets, the nesting and the numbering.

This is a description written with real bullets, a nested level and numbers in Wrike.

![Wrike item card whose description is a bulleted list with a nested level, followed by a numbered list](/img/wrike_slide_automation/wrike_07_list_description.png)

On the slide it prints like this.

![A looping slide where a Wrike description prints as a bullet list with nesting and numbers](/img/wrike_slide_automation/list_looping_slide.png)

#### What is the safest trigger setup?

1. Create a status that exists only for this automation, such as "Create Status Deck".
2. Set the automation's **Trigger Status** to that status.
3. Keep the **Automation Scope** on **Folder Level**. In Wrike, copy the link to the folder that holds your portfolio parents, paste it into **Wrike Folder Permalink**, and click **Verify Permalink**.
4. Leave **Include subfolders and subtasks (recursive)** ticked, so parents nested below that folder also trigger.
5. Attach the document to the **same task or folder**, so the deck lands next to the work.

Step 1 in Wrike: add the status to your workflow, as "Create Status Deck" is in this example. Do not move projects into it until the automation is ready.

![The Wrike status menu of a project, with the Create Status Deck status highlighted](/img/wrike_slide_automation/wrike_10_trigger_status.png)

Step 3 in Wrike: copy the link to the folder with the **Copy link to this item** button on its item card.

![The header of a Wrike folder card with the Copy link button highlighted](/img/wrike_slide_automation/wrike_11_folder_permalink.png)

In **Trigger Status** you pick *Workflow → Status* pairs, and you can pick more than one. Once an automation exists, the app locks the trigger status and the folder. It says "To change trigger status, delete and recreate this webhook", so to use another status, delete the automation and create it again.

<br/>

## Part 2: Design your PowerPoint template

### What order should the slides be in?

Put the slides in the order a reader should see them. The deck keeps your order and only grows at the looping slides.

| Pattern | Slide order | Good for |
| --- | --- | --- |
| **Portfolio review** | Title, Agenda, Summary, Looping block, Closing | Many engagements, one meeting. |
| **Status pack** | Title, Summary, Looping block | A short weekly update. |
| **Client pack** | Title, Agenda, Looping block, Summary, Next steps | Each engagement first, the rollup last. |

![A deck built from the portfolio review pattern: title, agenda, summary, four engagements with two slides each, and a closing slide](/img/wrike_slide_automation/deck_overview.png)

Tips:

- Ordinary slides such as the agenda and the closing slide stay as drawn. Use them for text that does not change.
- Put the **summary slide before** the looping block when readers want the rollup first.
- Keep **one** summary slide. Only one slide can have that role.

### How do I repeat more than one slide for each project?

Mark each slide as a **Looping slide**. When the slides are **next to each other**, they repeat together as one block.

| You mark slides | Result for projects A and B |
| --- | --- |
| 3 and 4, next to each other | A3, A4, B3, B4 |
| 3 and 5, with slide 4 in between | A3, B3, then slide 4, then A5, B5 |

Use adjacent slides when a project needs a header page and a detail page. Use separate slides only when something else belongs between them.

:::tip
Mark the looping slides on the template before you configure the automation, so you can check the whole deck's shape in the preview.
:::

### How do I put several tables on one summary slide?

Give each table its own **tag**, then choose its statuses.

1. In PowerPoint, set the table's **alt-text** (right-click, **View Alt Text**) or its **shape name** to a short tag in braces, such as `{delivered}`. Braces are optional and capital letters do not matter.
2. Add a short heading above each table, for example "Delivered". Use a plain text box for each heading.
3. In TurboDocx, open the template's **Details** page, and choose the statuses for each table.

Rules for the tag:

- Make each tag unique on the slide.
- Style the **last row** of the table as a sample row with placeholders in the cells. TurboDocx copies that row for each project, so the borders, fonts and fills carry over.
- If a tag is not found, the automation stops and posts a comment that names the tag.

### What happens when the rows do not fit on the slide?

By default, the summary **continues on extra slides** as the rows need them. You do not have to guess the number of projects in advance.

![The first page of a long summary: the Delivered table, then an In flight table that fills the rest of the slide](/img/wrike_slide_automation/overflow_page1.png)

![The continuation slide: the table header repeats and the rows carry on, with a colour rule and the next table below](/img/wrike_slide_automation/overflow_page2.png)

What the continuation does:

- **Rows stay in order.** The first page holds the first rows.
- **The table header repeats** on every page.
- **A heading travels with its table.** It prints once, where the table starts.
- **Shapes below wait for the next page.** When a table continues, the shapes below it, such as a note or a second table, move to the page where the table ends. The order never changes.
- **Footers, slide numbers and backgrounds repeat** on every page, unmoved.
- **No slide gets extra pages when everything fits.**

Design for it:

- Leave **empty space** under the last table. Do not stack a note directly against the bottom of a table.
- Keep headings in their own text box directly above the table.
- Make the **slide title** a title placeholder from the slide layout, not a loose text box. TurboDocx treats a text box above a table as that table's heading. A text box title above the first table can be taken for its heading, and your real heading is then left behind on top of the table.
- If you turn **Continue long tables on extra slides** off, rows that do not fit are left out. Keep it on unless you want a hard cap.

:::note
Pagination is skipped on a slide that uses certain legacy layout features, or when a table sits inside a group. In that case the rows that fit are kept and the rest are left out. If a long table does not continue, ungroup it and check the slide.
:::

### How much room should a list row have?

A cell with a list grows taller, one line for each item. A table with long lists therefore holds fewer rows per page.

- Put list placeholders in a **wide column**, and alone in their cell.
- Leave height for the longest list you expect.
- Expect fewer rows per page, and let the summary continue.
- A single-line value is written exactly as before.

In a looping slide, a text box that holds a list needs room below it. Leave empty space under it and do not place a shape directly beneath.

### How do I colour cells and show or hide shapes?

There are two separate tools, with different rules.

| Tool | What it does | Where it works |
| --- | --- | --- |
| **Cell colour** on a table | Colours **one column** from a Wrike field's value. Example: a Status cell turns green when the status is "In Progress". | Summary tables, and looping tables that read sub-projects. |
| **Colours & Visibility** on a shape | Colours a shape from a value, or drops the shape from a project's slide unless a value says it should show. | **Looping slides only.** |

![The settings dialog for a summary table, with its statuses and a cell colour rule](/img/wrike_slide_automation/10_color_setup_dialog.png)

Rules to remember:

- A shape rule must be on a **looping slide**. Mark the slide as a looping slide, then save the rule.
- A **banner** is usually two shapes: a coloured plate with a text box on top. Tag the **text box**. TurboDocx colours or hides the plate under it as well.
- Write the tag as a name in braces, such as `{status}`, or as the shape's alt-text.
- A rule with **no values** is the catch-all. It sets the default colour.
- A shape you do not configure appears on every slide, as drawn.
- Cell colour needs two fields: the field that **decides** the colour, and the **column to paint**. They are often different.

### What are the limits to plan for?

| Limit | Value |
| --- | --- |
| Looping slides per template | 20 |
| Slides repeated per deck | 500 (looping slides times included projects) |
| Summary slides per template | 1 |
| Pages one summary slide can continue onto | 50 |

For all limits and messages, see the [reference](./slide-automation-reference.md).

<br/>

## Common mistakes and fixes

| What you see | Likely cause | Fix |
| --- | --- | --- |
| A project is missing from the summary. | Its status is in no table. | Add the status to the right table on the template's **Details** page. |
| A summary table stays empty. | The table's tag does not match its alt-text or shape name. | Make them match exactly. |
| Wrike shows "The summary table tag ... was not found". | The summary role is on the wrong slide, or the tag was renamed. | Mark the right slide as the summary slide. Check the tag. |
| The looping slide does not repeat. | The slide is not marked as looping, or **Slide Automation** is off. | Mark the slide. Switch the toggle on in the automation. |
| Project slides appear in the wrong order. | The looping slides are not next to each other. | Move them together so they repeat as one block. |
| The same title shows on every project slide. | The placeholder is on an ordinary slide. | Move it to the looping slide. |
| Each project slide shows the portfolio name. | A looping placeholder is mapped to a parent field. | Map the placeholder to a project field. |
| The first table sits under the slide title and covers the first heading. | The slide title is a plain text box, so it was taken for the first table's heading. | Make the title a title placeholder from the layout. Keep the real headings as text boxes. |
| A banner is a block of colour with no text. | The placeholder behind it lost its Wrike field mapping, often after the template was replaced. | Map the placeholder again on the **Details** page. |
| A shape never changes colour. | Its rule lists values the field never has. | Open **Colours & Visibility** and match the values to the field. |
| A shape rule will not save. | The shape is not on a looping slide. | Mark its slide as a looping slide. |
| Rows are missing at the end of a table. | **Continue long tables on extra slides** is off. | Switch it on. |
| The deck is not made, and Wrike has a comment about the inclusion field. | The chosen field is not a Checkbox, or it was deleted. | Pick a Checkbox field, or clear the setting. |
| Wrike says the deck would repeat too many slides. | Looping slides times projects is over 500. | Use fewer looping slides, or include fewer projects. |
| A deck has no project slides. | No project is included. | Tick at least one project, or clear the inclusion field. |

## Related pages

- [How Slide Automation Builds a Deck](./slide-automation-how-it-works.md)
- [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md)
- [Slide Automation Reference](./slide-automation-reference.md)
- [Wrike Integration Troubleshooting & FAQ](./troubleshooting.md)
