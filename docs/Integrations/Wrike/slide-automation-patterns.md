---
title: Wrike Slide Automation Patterns for Professional Services
sidebar_position: 9.2
description: Recommended ways to structure Wrike projects and PowerPoint templates for slide automation, with do's and don'ts, slide order patterns and PowerPoint design rules.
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

Read [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md) first. It explains the words **parent project**, **engagement**, **milestone**, **summary slide** and **looping slide**. To set it up, follow [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md).

:::note
Every name in the examples, such as "Q4 Client Portfolio", "Website Redesign" and "Globex", is a made-up example. Use your own names.
:::

## Part 1: Structure your Wrike projects

### What is the best Wrike structure for a status deck?

Use **one parent project that holds one sub-project for each engagement**. Its children become the rows and the repeated slides.

![The parent project Q4 Client Portfolio in table view. The five engagements it holds are boxed.](/img/wrike_slide_automation/wrike_01_portfolio_subprojects.png)

Why this works:

- **The parent is the deck.** Its name and report date fill the title slide once.
- **Each engagement is one row and one set of looping slides.**
- **Milestones sit one level lower.** They can fill a table on that engagement's slide, one row each.

![The sub-projects of Website Redesign: Go live, Design sign-off and Kick-off with their status, due date and notes.](/img/wrike_slide_automation/wrike_09_milestone_subprojects.png)

#### Pattern A: Portfolio parent with one engagement for each sub-project

Use this when you report on many engagements at once.

| Wrike item | Becomes | Example |
| --- | --- | --- |
| Parent project | The deck, and the title slide values | Q4 Client Portfolio |
| Engagement (sub-project) | A summary row and one copy of the looping block | Website Redesign |
| Milestone (sub-project of an engagement) | A row in a looping table, when that table reads sub-projects | Kick-off, Design sign-off, Go live |

#### Pattern B: Customer Portal (phases)

Use this for a single large client. The parent is the engagement, and each sub-project is a phase.

| Wrike item | Becomes | Example |
| --- | --- | --- |
| Parent project | The deck, and the title slide values | Customer Portal (phases) |
| Sub-project | A phase row and a phase slide | Discovery, Build, Handover |

The summary slide then reads as a phase tracker, and the looping slide becomes a phase page.

![Pattern B: one project, Customer Portal (phases), with Discovery, Build and Handover as sub-projects.](/img/wrike_slide_automation/wrike_05_pattern_b_phases.png)

#### Pattern C: Clients as parents

Use this when each client has its own deck. Make one parent project for each client, with that client's engagements as its sub-projects. Each deck then reads one client only.

![Pattern C: a folder named Client decks with a parent per client, Initech and Globex, each holding its engagements.](/img/wrike_slide_automation/wrike_06_pattern_c_clients.png)

Do not put every client under one parent and hide the rest by hand. Use the inclusion checkbox (below) only to leave a few engagements out.

The slide order that suits each pattern is in [What order should the slides be in?](#what-order-should-the-slides-be-in).

### How do I design statuses so the tables split cleanly?

The summary tables route each engagement by its **routing status**. **You decide which status goes to which table, in TurboDocx** ([Step 10](./slide-automation.md#step-10-pick-the-statuses) of the how-to), so design your statuses first and then set the tables to match. The trigger status on the parent needs no table. See [which status does what](./slide-automation-how-it-works.md#which-status-does-what) and [which table each engagement goes to](./slide-automation-how-it-works.md#summary-rows).

A good split for professional services is three tables:

| Table on the slide | Statuses you route into it |
| --- | --- |
| **Delivered** | Completed, Accepted, Closed |
| **In flight** | In Progress, Build, Review |
| **Pipeline** | Planned, Proposed, On Hold |

Follow these rules:

- **Give every routing status a table.** An engagement whose status is in no table gets no summary row, and no comment tells you. It still gets its looping slides.
- **Use each status in one table only.** Otherwise an engagement could appear twice, and TurboDocx refuses to run.
- **Use the same names across workflows.** Matching is by status **name**, ignoring capital letters. "In Progress" in two workflows is the same rule.
- **Review the list when a workflow changes.** A new status needs a home.

### What should I do and not do in Wrike?

| Do | Don't | Why |
| --- | --- | --- |
| Use one parent project for each deck. | Don't spread one report over several unrelated parents. | The deck reads the direct children of one parent. |
| Keep only engagements directly under the parent. | Don't leave loose tasks in the parent. | Tasks placed directly in the parent are treated like engagements. Each one gets its own looping slides, and a summary row too if its status is routed to a table. |
| Give every engagement a clear, short name. | Don't use long names with dates and codes. | The name prints in headings and table cells, and long names wrap and overflow. |
| Use a **Checkbox** field to include or leave out an engagement. | Don't change an item's status just to hide it. | Status is for routing. Hiding by status drops it from the summary but not from the looping slides. |
| Create a **dedicated trigger status**, for example "Create Status Deck". | Don't trigger on a status that people use in daily work. | The deck would be rebuilt every time someone moves a parent through that status. |
| Move only **parent projects** into the trigger status. | Don't move an engagement into it. | The deck is built from the direct children of the item you move. An engagement gives a deck of its milestones. |
| Narrow the trigger with **Folder Level** scope. | Don't use **Account Level** scope for a deck. | Any project in the account that reaches the status would run the automation. |
| Map custom fields to placeholders once, on the template. | Don't type the same values into slides by hand. | The deck stays correct when Wrike changes. |
| Write lists as real bullets or numbers in the description. | Don't use dashes or spaces to fake a list. | Real lists keep their bullets, nesting and numbering on the slide. |
| Keep statuses to a small, named set. | Don't invent a status for each engagement. | Each status must be routed into one table. |

This is the loose-tasks mistake in Wrike. The two tasks have no place in a status deck, yet each would get its own looping slides, and a summary row if its status (for example New) is routed to a table.

![A parent that holds two loose tasks, Book meeting room and Send weekly email, next to two projects. The tasks are boxed.](/img/wrike_slide_automation/wrike_08_loose_tasks.png)

### How do I include only some engagements?

Add a Wrike **Checkbox** custom field, for example "Include in report". Then choose it as the **Project Inclusion Field** in the automation. Only engagements with the box ticked appear, in the summary and in the looping slides.

In this example, **Security Audit** has the box cleared, so it is left out of the deck. The other four are ticked.

![The Include in report column. Security Audit is unticked, the other four are ticked.](/img/wrike_slide_automation/wrike_03_inclusion_checkbox.png)

- This field is **optional**. Leave it blank to include every direct child.
- If you choose a field, it must be a **Checkbox**. A field that was deleted or changed in Wrike stops the deck, and Wrike gets a comment. See the [reference](./slide-automation-reference.md#symptoms-and-fixes).

### How do I map custom fields to placeholders?

Map each placeholder in the template to a Wrike field. The clicks are in [Step 2a of the how-to](./slide-automation.md#step-2a-map-placeholders-to-wrike-fields). Two habits help:

- Use the same placeholder name for the same fact everywhere, such as `{client}`.
- Map once on the template. Every automation that uses the template then shares the mapping.

In this example, Client and Owner are text custom fields on each engagement. They fill the Client and Owner cells in the summary and on the looping slide.

![The Client, Owner and Next steps custom field columns.](/img/wrike_slide_automation/wrike_04_custom_fields.png)

### How do I make a description print as a list?

Write the description in Wrike with real bullets or numbers. Put the placeholder **alone in its cell or text box** in PowerPoint. TurboDocx then writes one line for each item and keeps the bullets, the nesting and the numbering.

![The Website Redesign card. The description is a list with bullets, nested bullets and numbers.](/img/wrike_slide_automation/wrike_07_list_description.png)

The map page shows [where the description lands on the slide](./slide-automation-how-it-works.md#engagement-overview-looping-slide-1).

### What is the safest trigger setup?

1. Create a status that exists only for this automation, such as "Create Status Deck". Add it to your workflow. Do not move parents into it until the automation is ready.
2. Set the automation's **Trigger Status** to that status.
3. Keep the **Automation Scope** on **Folder Level**. Paste the permalink of the folder that holds your portfolio parents into **Wrike Folder Permalink**.
4. Leave **Include subfolders and subtasks (recursive)** ticked, so parents nested below that folder also trigger.

Any item in the folder that enters the trigger status is treated as the parent of a deck.

The exact clicks are in Step 4 of the [how-to](./slide-automation.md#step-4-create-or-edit-the-automation).

Once an automation exists, the app locks the trigger status and the folder. It says "To change trigger status, delete and recreate this webhook". The word webhook means the automation, so to use another status, delete the automation and create it again.

<br/>

## Part 2: Design your PowerPoint template

### What order should the slides be in?

Put the slides in the order a reader should see them. The deck keeps your order and only grows at the looping slides.

| Slide pattern | Slide order | Good for | Fits Wrike pattern |
| --- | --- | --- | --- |
| **Portfolio review** | Title, Agenda, Summary, Looping block, Closing | Many engagements, one meeting. The summary is the rollup, and the looping block is one engagement each. | A: Portfolio parent |
| **Status pack** | Title, Summary, Looping block | A short weekly update. The summary reads as a phase tracker, and each phase gets its own page. | B: Customer Portal (phases) |
| **Client pack** | Title, Agenda, Looping block, Summary, Next steps | Each engagement first, the rollup last. Each deck is one client. | C: Clients as parents |

Tips:

- Ordinary slides such as the agenda and the closing slide stay as drawn. Use them for text that does not change.
- Put the **summary slide before** the looping block when readers want the rollup first.
- Keep **one** summary slide. Only one slide can have that role.

### How do I repeat more than one slide for each engagement?

Mark each slide as a **Looping slide**. When the slides are **next to each other**, they repeat together as one block.

| You mark slides | Result for engagements A and B |
| --- | --- |
| 3 and 4, next to each other | A3, A4, B3, B4 |
| 3 and 5, with slide 4 in between | A3, B3, then slide 4, then A5, B5 |

Use adjacent slides when an engagement needs an overview page and a detail page. Use separate slides only when something else belongs between them. The [block diagram](./slide-automation-how-it-works.md#what-happens-to-several-looping-slides-in-a-row) shows this.

### How do I put several tables on one summary slide?

Give each table its own **tag**, then choose its statuses.

1. In PowerPoint, set the table's **alt-text** (right-click the table, then **View Alt Text**) or its **shape name** to a short tag in braces, such as `{delivered}`. Braces are optional and capital letters do not matter.
2. Add a short heading above each table, for example "Delivered". Use a plain text box for each heading.
3. In TurboDocx, open the template's **Details** page, and choose the statuses for each table.

Rules for the tag:

- Make each tag unique on the slide.
- Style the **last row** of the table as a sample row with placeholders in the cells. TurboDocx copies that row for each engagement, so the borders, fonts and fills carry over.
- If a tag is not found, the automation stops and posts a comment that names the tag.

### How do I design for long tables?

By default, the summary continues on extra slides as the rows need them. The map page shows [how a long table continues](./slide-automation-how-it-works.md#what-happens-when-a-table-has-too-many-rows). Design for it:

- Leave **empty space** under the last table. Do not stack a note directly against the bottom of a table.
- Keep headings in their own text box directly above the table.
- Make the **slide title** a title placeholder from the slide layout, not a loose text box. TurboDocx treats a text box above a table as that table's heading, so a loose title above the first table can be taken for its heading.
- Keep **Continue long tables on extra slides** on unless you want a hard cap.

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

### How do I color cells and show or hide shapes?

There are two separate tools, with different rules.

| Tool | What it does | Where it works |
| --- | --- | --- |
| **Cell colour** on a table | Colors **one column** from a Wrike field's value. Example: a Status cell turns green when the status is "Completed". | Summary tables, and looping tables that read sub-projects. |
| **Colours & Visibility** on a shape | Colors a shape from a value, or drops the shape from an engagement's slide unless a value says it should show. | **Looping slides only.** |

![The settings dialog for a summary table, with its statuses and a cell color rule](/img/wrike_slide_automation/10_color_setup_dialog.png)

Rules to remember:

- A shape rule must be on a **looping slide**. Mark the slide as a looping slide, then save the rule.
- A **banner** is usually two shapes: a colored plate with a text box on top. Tag the **text box**. TurboDocx colors or hides the plate under it as well.
- Write the tag as a name in braces, such as `{status}`, or as the shape's alt-text.
- A rule with **no values** is the catch-all. It sets the default color.
- A shape you do not configure appears on every slide, as drawn.
- Cell color needs two fields: the field that **decides** the color, and the **column to paint**. They are often different.

For limits and for fixes to common mistakes, see the [Slide Automation Reference](./slide-automation-reference.md).

:::tip Need help?

TurboDocx can set up slide automation and your template with you: [Contact us](https://www.turbodocx.com/contact).

Wrike's own services team can help you shape your Wrike spaces, workflows and custom fields. See [Wrike professional services](https://www.wrike.com/professional-services/).

:::

## Related pages

- [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md)
- [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md)
- [Slide Automation Reference](./slide-automation-reference.md)
- [Wrike Integration Troubleshooting & FAQ](./troubleshooting.md)
