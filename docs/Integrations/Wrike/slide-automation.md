---
title: How to Build a PowerPoint Status Deck from Wrike
sidebar_position: 9
description: Turn one PowerPoint template into a status deck that fills a summary table from your Wrike projects and repeats a slide for each project.
keywords:
  - wrike powerpoint
  - wrike slide automation
  - wrike status deck
  - wrike summary slide
  - wrike looping slide
  - wrike project status report
  - powerpoint automation wrike
---

# How to Build a PowerPoint Status Deck from Wrike

**Slide automation** turns a single PowerPoint template into a full status deck. When the Wrike automation runs, TurboDocx does two things:

- It fills a **summary slide** with one table row for each of your Wrike engagements (the sub-projects of one parent), grouped into tables you define.
- It repeats a **looping slide** with one copy for each engagement, filled with that engagement's own details.

So a two-slide template can produce a fifteen-slide deck, without anyone copying and pasting a slide per project.

[![The Wrike tree of Q4 Client Portfolio next to the 12 slides it produces: title, agenda and next steps are ordinary, one summary slide, and two looping slides for each of four engagements. Security Audit has no slides.](/img/wrike_slide_automation/map_E_deck.png)](./slide-automation-how-it-works.md)

This page covers the setup steps. To see where each slide gets its data first, read [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md). Two other pages go with it:

- [Slide Automation Patterns](./slide-automation-patterns.md) shows how to structure your Wrike projects and your PowerPoint.
- [Slide Automation Reference](./slide-automation-reference.md) lists every Wrike comment, limit and fix.

For the basics of connecting Wrike and creating an automation, see [Setting Up a Wrike Automation](./setting-up-automation.md).

## What will you do?

You work in three places. Most of the work happens once, when you set up the template. After that, the only thing you do each time is one status change in Wrike.

| Part | Where | Who usually does it | What you do | Steps |
| --- | --- | --- | --- | --- |
| **1. PowerPoint** | Your .pptx file, on your computer | The person who designs the deck | Tag each summary table, style a sample row, give each table a heading. | [Part 0](#part-0-prepare-your-powerpoint) |
| **2. TurboDocx** | The template's **Details** page and its Wrike automation | A TurboDocx admin | Mark which slide is the summary and which slides loop, map placeholders to Wrike fields, create the automation, choose which status goes to which table, and set optional colors. | [Parts 1 to 5](#part-1-tell-turbodocx-which-slides-do-what) |
| **3. Wrike** | Your parent project | The project manager, each reporting cycle | Move the parent project into the trigger status. The deck is attached to it. | [Test it](#test-it) |

## Prerequisites

- A **PowerPoint (.pptx)** template uploaded to TurboDocx
- A connected Wrike account (see [Setting Up a Wrike Automation](./setting-up-automation.md))
- A Wrike parent project that contains the engagements you want in the deck (an engagement is a sub-project of the parent)
- Variables on your template mapped to Wrike fields (you do this in [Step 2a](#step-2a-map-placeholders-to-wrike-fields))

:::note
Slide automation only applies to PowerPoint templates. Word templates use [document generation](./document-generation-automation.md) instead.
:::

<br/>

## Part 0: Prepare your PowerPoint

Do this in PowerPoint before you upload the file. It takes a few minutes, and most "empty table" problems come from skipping it.

1. **Tag each summary table.** On the summary slide, select a table and open **Alt Text**. Alt Text is the hidden description every PowerPoint shape carries, meant for screen readers. To open it, right-click the table, then choose **View Alt Text**. Type the table's tag there, for example `{delivered}`. Each tag must be unique on the slide. Braces are optional and capital letters do not matter, so `{delivered}`, `delivered` and `Delivered` all match. This guide writes tags in braces, the way the **Details** page shows them.

   Click the table's **border** so the whole table is selected, not a single cell, then right-click it and choose **View Alt Text** (as shown in Microsoft PowerPoint):

   ![Microsoft PowerPoint right-click menu on the Delivered table, with View Alt Text boxed in red](/img/wrike_slide_automation/pptx_view_alt_text_menu.png)

   The **Alt Text** pane opens on the right (as shown in Microsoft PowerPoint). Type the tag in its box, boxed in red below. You can also open the pane from **Accessibility > Alt Text** on the ribbon. Leave **Mark as decorative** unticked.

   ![Microsoft PowerPoint with the Delivered table, the Alt Text ribbon button and the Alt Text box (holding the tag delivered) boxed in red](/img/wrike_slide_automation/pptx_alt_text_pane.png)

   Repeat for the other tables on the slide, for example `{in_flight}` and `{pipeline}`. Prefer the Selection Pane? You can instead rename the table there (**Home > Arrange > Selection Pane**, double-click its name) to its tag. TurboDocx reads Alt Text first, then the shape name.
2. **Style the last row as a sample row.** Put a placeholder in each cell of the table's **last row**, such as `{project_name}` and `{client}`. TurboDocx copies that row once for each project, so its borders, fonts and fills carry over.
3. **Give each table a heading in its own text box.** Put a short text box, such as "Delivered", directly above each table. The heading travels with its table when the table continues on another slide.
4. **Make the slide title a title placeholder from the layout.** Do not draw the title as a loose text box. A loose text box above the first table is taken for that table's heading.
5. **Leave empty space under tables and lists.** Keep empty space under the last table, and do not stack a note directly against its bottom, because the table can grow or continue on another slide. A cell or text box that holds a list grows one line for each item, so give it a wide column and height for the longest list you expect. Expect fewer rows per page when cells hold long lists. A single-line value is written as it is.
6. **Put the slides in the order a reader should see them.** The deck keeps your order and only grows at the looping slides. Ordinary slides such as the agenda and the closing slide stay as drawn, so use them for text that does not change. Keep **one** summary slide, and put it before the looping slides when readers want the rollup first. Common orders:
   - **Portfolio review:** Title, Agenda, Summary, looping slides, Closing. Fits [Pattern A](./slide-automation-patterns.md#pattern-a).
   - **Status pack:** Title, Summary, looping slides. Fits [Pattern B](./slide-automation-patterns.md#pattern-b).
   - **Client pack:** Title, Agenda, looping slides, Summary, Next steps. Fits [Pattern C](./slide-automation-patterns.md#pattern-c).
7. **Upload the file.** You map its placeholders to Wrike fields in [Step 2a](#step-2a-map-placeholders-to-wrike-fields).

For banners, status badges and other shapes you want to color or hide, name the shape or give it alt-text in braces, such as `{status}`. See Part 5.

### What the four template slides look like

These renders show the example template before any data is added. The numbers mark what to check on each slide.

**Title slide.** `{portfolio_name}` and `{report_date}` come from the parent.

![The template title slide with the two placeholders outlined.](/img/wrike_slide_automation/tmpl_title.png)

**Summary slide.**

![The template summary slide with numbered callouts on the title, the Delivered heading, the table tags and the sample row.](/img/wrike_slide_automation/tmpl_summary.png)

1. The title is the layout's title placeholder, not a loose text box.
2. Each heading is in its own text box.
3. The table's Alt Text is its tag, for example `{delivered}`.
4. The last row is the sample row.
5. `{in_flight}` and `{pipeline}` are tagged the same way.

**Looping slide 1.**

![The template engagement slide with its placeholders outlined.](/img/wrike_slide_automation/tmpl_looping.png)

1. `{project_name}`, `{client}`, `{owner}` and `{due_date}` are filled per engagement.
2. The `{status}` shape can change color.
3. `{description}` keeps its bullets.

**Looping slide 2.**

![The template milestones slide with its table and sample row outlined.](/img/wrike_slide_automation/tmpl_milestones.png)

1. The `{milestones}` table reads the engagement's sub-projects.
2. It has one sample row.
3. `{project_name}` is the engagement's name.

<br/>

## Part 1: Tell TurboDocx which slides do what

TurboDocx needs to know which slide is your summary and which slides repeat. You mark this on the template itself, so it is remembered for every run.

### Step 1: Open the slide preview

Open **Templates** in the left menu. On your template's card, click the **"..."** button and choose **Edit Template & Preferences**. This opens the template's **Details** page. Clicking the card itself opens the page for generating a document instead.

![The template card menu with Edit Template & Preferences highlighted](/img/wrike_slide_automation/15_template_menu_details.png)

A Wrike icon on the card means the template already has a Wrike automation.

On the **Details** page, on the right, you will see a page-by-page preview of your PowerPoint file. Each page here is one slide. Hidden slides are not shown, and the numbers count only the slides you can see.

Hover over the slide you want to mark, and click the round **+** button in its top-right corner.

![Template details page with the mark slide button on a slide preview highlighted](/img/wrike_slide_automation/01_mark_slide_button.png)

### Step 2: Choose the slide's role

A short menu opens with the roles you can give a slide.

![The slide role menu open, showing Summary slide, Looping slide and No role](/img/wrike_slide_automation/02_slide_role_picker.png)

- **Summary slide**: the slide holding the tables you want filled with one row per project. Only one slide can be the summary slide.
- **Looping slide**: a slide that is repeated once for every project. You can mark **several** slides as looping. Looping slides that sit next to each other repeat together as a block.

When slides sit next to each other, they repeat together. Marking slides 3 and 4 gives A3, A4, B3, B4 for engagements A and B. Marking slides 3 and 5, with slide 4 between them, gives A3, B3, then slide 4, then A5, B5. Use next-door slides when an engagement needs an overview page and a detail page. Use separate slides only when something else belongs between them. The [block diagram](./slide-automation-how-it-works.md#what-happens-to-several-looping-slides-in-a-row) shows this.
- **No role**: the slide stays as it is, and is filled once from the parent project.

Click the role you want. Your choice saves straight away, and the slide's preview shows a label so you can see at a glance what is marked.

:::tip
Mark your looping slides **before** you configure the automation. That way you can check the whole deck's shape in the preview first.
:::

### Step 2a: Map placeholders to Wrike fields

A **placeholder** is a name in braces on a slide, such as `{client}`. You tell TurboDocx which Wrike field fills it. You do this once, on the template. Every automation that uses the template shares the mapping.

1. On the **Details** page, find the placeholder in the **Template Variables** list. The list is grouped by slide, and placeholders on a summary or looping slide are not in the top of the list: expand that slide's **Shapes & more** section, then click the arrow beside a table, such as `{delivered}`, to open its placeholders. Placeholders in text boxes on a looping slide, such as `{client}`, are under that slide's **Shapes & more** too.
2. Click the pencil icon on the placeholder's card (**Edit Variable**).
3. Under **Default Value**, click the three dots, then choose **Wrike Field**.
4. In **Select Wrike Field**, type part of the field's name, for example "Client", and click the field in the list. Built-in fields such as Title, Status and Description are under **General**. Your own custom fields are under **Custom Fields**.
5. Click **Save Changes**. The placeholder's card now reads **Wrike: Client**.

![The Select Wrike Field window with the Client field boxed, over the settings of the client placeholder](/img/wrike_slide_automation/16_field_mapping.png)

What this setting does:

![Three panels. In Wrike, the Client and Owner fields on the Website Redesign card. In TurboDocx, the client and owner placeholders mapped to them. On the slide, Globex and Sam Sample.](/img/wrike_slide_automation/strip_mapping.png)

1. The Wrike field **Client** (Globex) is mapped to `{client}`, so the slide prints Globex.
2. The Wrike field **Owner** (Sam Sample) is mapped to `{owner}`, so the slide prints Sam Sample.

Two habits keep mapping simple:

- Use the same placeholder name for the same fact everywhere, such as `{client}`.
- Map once on the template. Every automation that uses the template then shares the mapping.

**Descriptions as lists.** Write the Wrike description with real bullets or numbers, not dashes or spaces. Put the description placeholder **alone in its cell or text box** in PowerPoint. TurboDocx then writes one line for each item and keeps the bullets, the nesting and the numbering. Leave empty space below that text box. See [where the description lands on the slide](./slide-automation-how-it-works.md#engagement-overview-looping-slide-1).

![The Website Redesign card. The description is a list with bullets, nested bullets and numbers.](/img/wrike_slide_automation/wrike_07_list_description.png)

In this example, Client and Owner are text custom fields on each engagement. They fill the Client and Owner cells in the summary and on the looping slide.

![The Client, Owner and Next steps custom field columns.](/img/wrike_slide_automation/wrike_04_custom_fields.png)

For more detail on field mapping, see [Static Field Mapping](./field-mapping.md).

<br/>

## Part 2: Create the automation and turn on slide automation

The table settings in Part 3 are saved on an automation, so create the automation first.

### Step 3: Open your Wrike configuration

On the same **Details** page, click the **"..."** button next to **Edit**, then click **Configure Wrike**.

![The template actions menu with the Configure Wrike option highlighted](/img/wrike_slide_automation/03_configure_wrike.png)

### Step 4: Create or edit the automation

Your configured automations are listed here. To start a new one, click **Create Automation**. To change an existing one, click its **"..."** button and choose **Edit**.

![The Wrike Automations dialog with the Create Automation button highlighted](/img/wrike_slide_automation/04_automation_card.png)

The wizard has four steps: **When to trigger**, **What to do**, **Configure action** and **Review & activate**.

In **When to trigger**:

1. Open **Trigger Status** and pick the workflow and status that starts the deck. They are listed as *Workflow → Status*, and you can pick more than one. We recommend a status used only for this deck. This is the **trigger status**.
2. Under **Automation Scope**, keep **Folder Level**. **Folder Level** means only items inside one Wrike folder (and its subfolders) can start the deck. **Account Level** means any item in your whole Wrike account that reaches the status starts it. We advise against Account Level.
3. In Wrike, copy the link to the folder that holds your portfolio **parent projects**. This link is the folder's **permalink**: an address that always opens that one folder. On the folder's item card, use the **Copy link to this item** button. Paste it into **Wrike Folder Permalink**, then click **Verify Permalink**. A green **Verified Successfully** message shows the folder's name.
4. Leave **Include subfolders and subtasks (recursive)** ticked. Recursive means the automation also covers everything nested below the folder, not only the items directly inside it, so parents in subfolders also trigger.
5. Click **Next**.

![The When to trigger step with the Trigger Status field and the Folder Level permalink field highlighted. The permalink is verified.](/img/wrike_slide_automation/04b_trigger_and_scope.png)

This is what the two Wrike sides look like: the trigger status in the status menu of the parent project, and the folder's copy link button.

![The status menu of the parent project Q4 Client Portfolio. The Create Status Deck status is boxed.](/img/wrike_slide_automation/wrike_10_trigger_status.png)

![The card of the folder with the link button boxed.](/img/wrike_slide_automation/wrike_11_folder_permalink.png)

What this setting does:

![Three panels. In Wrike, the status menu of the parent with Create Status Deck boxed, and the folder name. In TurboDocx, the Trigger Status and the folder permalink. On the slide, the whole 12-slide deck.](/img/wrike_slide_automation/strip_trigger.png)

1. When you move the parent to **Create Status Deck**, it matches the automation's Trigger Status, and the whole deck is built.
2. The folder that holds the parent. Its link goes into **Wrike Folder Permalink**, so only parents in that folder start a deck.

This is the safest setup: the dedicated status means the deck is not rebuilt each time someone moves a parent through a status people use every day, and Folder Level scope stops any other project in the account from starting a deck. Move only **parent projects** into the trigger status. The deck is built from the direct children of the item you move, so an engagement gives a deck of its milestones. Once an automation exists, the app locks the trigger status and the folder, with the message "To change trigger status, delete and recreate this webhook". The word webhook means the automation, so to use another status, delete the automation and create it again.

In **What to do**, choose **Generate Document**. In **Configure action**, click **Use Current Template** to use the template you opened. To use another one, click **Browse**. The **Slide Automation** panel shows up once a template is chosen.

### Step 5: Switch on slide automation

In **Configure action**, scroll to the **Slide Automation** panel and turn its switch on.

![The Configure action step with the Slide Automation toggle highlighted](/img/wrike_slide_automation/05_enable_slide_automation.png)

Turning this on reveals the settings in the rest of this part. Leave it off and the automation generates a normal document, ignoring any slide roles you marked.

### Step 6: Decide what happens when a table outgrows its slide

A summary table can have more rows than fit on one slide, when you have more projects than the table was drawn for. **Continue long tables on extra slides** decides what happens then. It is **on by default**.

![The Continue long tables on extra slides switch highlighted and switched on](/img/wrike_slide_automation/11_continue_long_tables.png)

What this setting does:

![Three panels. In Wrike, a large portfolio with many In Progress rows. In TurboDocx, Continue long tables on extra slides switched on. On the slide, the summary continues on a second slide.](/img/wrike_slide_automation/strip_long_tables.png)

1. A parent with 26 engagements has too many rows for one summary slide. With **Continue long tables on extra slides** on, the rows carry on over extra copies of the slide (pages 1 and 2 shown).

With it on, the rows that do not fit continue on new slides. Each new slide is a copy of the summary slide that carries the next rows. It keeps the table's header, columns and widths. The heading above a table, such as "Delivered", is printed once, where that table starts.

To design for long tables, keep headings in their own text box directly above the table and make the slide title a title placeholder (see [Part 0](#part-0-prepare-your-powerpoint)). Pagination is skipped on a slide that uses certain legacy layout features, or when a table sits inside a group. Then the rows that fit are kept and the rest are left out, so ungroup the table if a long table does not continue.

With it off, each table shows only the rows that fit on its own slide, and the rest are left out of the deck.

:::tip
The deck grows only as much as it needs to. If every project fits, no extra slides are added.
:::

### Step 7: (Optional) Filter projects with a checkbox field

By default, **every direct child** of the triggering project goes into the deck. If you would rather choose them, pick a Wrike **Checkbox** custom field here. Then only projects with that box ticked are included, in the summary and in the looping slides.

![The Project Inclusion Field picker highlighted, with no field selected](/img/wrike_slide_automation/06_project_inclusion_field.png)

**This field is optional.** Leave it blank to include everything, which is what most teams want to start with. To leave an engagement out, clear its box. Do not change its status to hide it: status is for routing, so hiding by status drops the engagement from the summary but not from the looping slides.

In Wrike, a **Checkbox field** is a custom field that holds a tick box, ticked or not. You add it as a column on your projects. Here the example field is "Include in report".

![Wrike table view with the Include in report checkbox column highlighted](/img/wrike_slide_automation/wrike_03_inclusion_checkbox.png)

What this setting does:

![Three panels. In Wrike, the Include in report column with Security Audit unticked. In TurboDocx, Include in report chosen as the Project Inclusion Field. On the slide, the summary has no row for Security Audit.](/img/wrike_slide_automation/strip_inclusion.png)

1. **Security Audit** has **Include in report** unticked. The automation reads that checkbox (the **Project Inclusion Field**), so the summary has no row for it, and it gets no looping slides either.

:::caution
If you do pick a field, it must be a **Checkbox** field. Picking another type, or picking a field that is later deleted in Wrike, stops the deck from being built, and TurboDocx posts a comment on the Wrike task that explains why.
:::

### Step 8: Review and save the automation

Click **Next** to reach **Review & activate**. Under **Name Your Automation**, enter a name (a suggested one is filled in), then click **Create Automation**. The automation is live from this point.

Creating the automation saves it straight away. You do not need to click **Save Configuration** in the **Wrike Automations** dialog afterwards. That button only turns on when you change something else in the integration settings.

<br/>

## Part 3: Choose which projects go in each summary table

The summary slide can hold several tables, for example one for delivered work and one for work in flight. Each table collects projects by their Wrike status. You set this on the template's **Details** page.

:::note
Status and color settings are saved against an automation. If the template has none yet, the dialog tells you to create one first, and its fields stay switched off.

![The settings dialog showing that the template has no active Wrike automation yet](/img/wrike_slide_automation/13_create_automation_first.png)
:::

### Step 9: Open a table's settings

On the **Details** page, find the **Summary slide** group. Each tagged table is one row. The statuses you can pick are the **routing statuses** your engagements use. Click **Choose Statuses** on the table's row. It shows a warning triangle until the table has statuses. Once they are saved, the same button lists them, for example **Statuses: In Progress**. The dialog that opens is titled **Shape settings**, even for a table.

The **table tag** is the table's name on the slide. You set it in PowerPoint (Part 0), as the table's alt-text or its shape name, so TurboDocx knows which table to fill.

![The Choose Statuses button on a summary table row highlighted](/img/wrike_slide_automation/07_summary_table_row.png)

### Step 10: Pick the statuses

In **Which projects appear**, click **Pick the Wrike statuses** and choose the statuses that send an engagement into this table. You can choose several.

![The Which projects appear field highlighted in the Shape settings dialog](/img/wrike_slide_automation/08_status_picker.png)

**You decide which status goes to which table, here in TurboDocx.** Wrike does not know about your tables, and TurboDocx does not guess. Each engagement goes to the table that lists its Wrike status.

What this setting does:

![Three panels. In Wrike, the two In Progress engagements. In TurboDocx, In Progress ticked for the in_flight table. On the slide, both engagements are rows of the In flight table.](/img/wrike_slide_automation/strip_statuses.png)

1. ERP Rollout and Data Migration both have the Wrike status **In Progress**. You ticked In Progress for the `{in_flight}` table, so both land in it.

:::note
A status can belong to **only one** table, so a project never lands in two tables. If a project's status is in no table, it gets **no summary row**, and no comment is posted about it. It still gets its looping slides, because looping does not look at status. Give every status a table.
:::

A good split for professional services is three tables:

| Table on the slide | Statuses you route into it |
| --- | --- |
| **Delivered** | Completed, Accepted, Closed |
| **In flight** | In Progress, Build, Review |
| **Pipeline** | Planned, Proposed, On Hold |

Follow these rules when you design the statuses:

- **Give every routing status a table.** An engagement whose status is in no table gets no summary row, and no comment tells you.
- **Use each status in one table only.** Otherwise an engagement could appear twice, and TurboDocx refuses to run.
- **Use the same names across workflows.** Matching is by status **name**, ignoring capital letters. "In Progress" in two workflows is the same rule.
- **Keep statuses to a small, named set**, and do not invent a status for each engagement. Review the list when a workflow changes, because a new status needs a home.

The trigger status on the parent needs no table. See [which status does what](./slide-automation-how-it-works.md#which-status-does-what).

Click **Save**. Once a table has statuses, its row on the **Details** page shows them.

<br/>

## Part 4: Color table cells by value (optional)

You can color the cells of one column based on what a Wrike field says. For example, turn the **Status** cell green when a project is Completed.

### Step 11: Add a color rule

In the same dialog, under **Cell color**, click **Add A Color Rule**.

![The Add A Color Rule button highlighted](/img/wrike_slide_automation/09_color_setup_button.png)

### Step 12: Say what decides the color, and what gets painted

A rule asks two questions, because they are usually different:

- **Decide by**: the Wrike field whose value chooses the color.
- **Paint this column**: the column that changes. The list comes from the table in your deck, so you pick a real column.

![The Decide by and Paint this column pickers highlighted in a color rule](/img/wrike_slide_automation/10_color_setup_dialog.png)

What this setting does:

![Three panels. In Wrike, the Status pills. In TurboDocx, a color rule that decides by Status and paints the status column. On the slide, the Status cells are colored.](/img/wrike_slide_automation/strip_colour_rule.png)

1. **Decide by Status**: the rule reads each engagement's Wrike status.
2. **Paint this column**: only the Status cells change, not the whole row.
3. The color you picked for the value fills the cell. In Progress is light blue here.

Then add a color for each value:

1. Click **Add A Value** and pick a value. It offers the statuses you routed into this table.
2. Click the **color square** to set the cell's background, or type a hex code such as `#007016`.
3. Optionally click the **A** button to set a text color, so the writing stays readable on a dark fill.

Click **Save** when you are done.

:::tip
Only one cell changes, not the whole row. The column you paint does not have to be the one that decides. A table can show the engagement, client and owner with no status column at all, yet still turn the **engagement** cell green from the project's status.
:::

<br/>

## Part 5: Color and hide shapes on the slide (optional)

Parts 3 and 4 cover tables. A slide often has other marked-up pieces too, such as the status badge in the corner of a project slide. These are set up from the **Details** page as well, and they work on **looping slides only**.

Mark the shape in PowerPoint by giving it a name or alt-text wrapped in braces, such as `{status}`. The template's **Details** page then lists it under the looping slide.

### Step 13: Open a tagged shape

Click **Colors & Visibility** on the shape's row.

### Step 14: Say what the shape does

Under **What this shape does**, pick one:

- **Changes color**: the shape stays on every slide and takes its color from a Wrike field. For example, a banner that turns red when a project is at risk.
- **Appears and disappears**: the shape is dropped from a project's slide unless the field says to show it. For example, a warning note that only shows on projects that have something to warn about.
- **Both**: a shape that does each, keyed on its own field.

![The Shape settings dialog with What this shape does set to Changes color](/img/wrike_slide_automation/12_shape_settings.png)

What this setting does:

![Three panels. In Wrike, the Completed status of Website Redesign. In TurboDocx, the shape set to change color with Completed green. On the slide, a green Completed badge.](/img/wrike_slide_automation/strip_shape_colour.png)

1. The shape `{status}` is set to **Changes color** from the Status field. Completed is green, so Website Redesign's badge is green.

A **banner** is usually two shapes: a colored plate with a text box on top. Tag the **text box**. TurboDocx colors or hides the plate under it as well.

Only the settings for your choice are shown.

- For **Changes color**, pick the field, then add a color for each value. **A rule with no values covers everything the others miss**, which is how you set a default color.
- For **Appears and disappears**, pick the field, then either list the values that show the shape, or switch on **Whenever the field has any value**.

A shape you leave unconfigured simply appears on every slide, as drawn in the template.

:::note
If you try to save one of these rules on a shape that is not on a looping slide, TurboDocx refuses with: "Show/hide and highlight rules work on looping slides only. Mark the slide as a looping slide, then save the rule."
:::

### Step 15: (Optional) Fill a looping table from sub-projects

A table on a looping slide can show a project's **sub-projects**, one row each. Click **Rows & Colors** on its row, then switch on **Read the project's sub-projects, one row each**. Under **Which sub-projects**, you can pick a Checkbox field so that only ticked sub-projects appear. Leave it empty to list them all.

![The Where the rows come from section, with the sub-projects switch highlighted](/img/wrike_slide_automation/14_looping_table_rows.png)

What this setting does:

![Three panels. In Wrike, the sub-projects of Website Redesign. In TurboDocx, the switch to read sub-projects. On the slide, the milestones table with one row for each.](/img/wrike_slide_automation/strip_subprojects.png)

1. Kick-off, Design sign-off and Go live are sub-projects of Website Redesign. With **Read the project's sub-projects, one row each** on, each one becomes a row of the milestones table.

<br/>

## Test it

1. In Wrike, open the **parent project**, for example Q4 Client Portfolio.
2. Move the **parent** into the trigger status, for example **Create Status Deck**.
3. After a short wait, the deck is attached to the parent in Wrike. Open the attachment and check the title, the summary tables and the looping slides.

The parent's direct sub-projects become the rows and looping slides. If you move an engagement instead, the deck is built from that engagement's own sub-projects (its milestones).

If no deck appears, look for a **Slide Automation Failed** comment on the parent.

<br/>

## If something is wrong

The three most common problems:

**Some engagements are missing from the summary.**
Their Wrike status is not listed in any of your tables. Add it to the right table's statuses in Step 10.

**A summary table stayed empty.**
The table's tag does not match the table on the slide. Check the table's alt-text or shape name in PowerPoint and make it match the tag exactly.

**The looping slide did not repeat.**
Check the slide is still marked as a **Looping slide** (Step 2), and that **Slide Automation** is switched on (Step 5).

For every other symptom and every message Wrike can show, see [Symptoms and fixes](./slide-automation-reference.md#symptoms-and-fixes) in the Slide Automation Reference. For anything else, see [Wrike Integration Troubleshooting & FAQ](./troubleshooting.md).

:::tip Need help?

TurboDocx can set up slide automation and your template with you: [Contact us](https://www.turbodocx.com/contact).

Wrike's own services team can help you shape your Wrike spaces, workflows and custom fields. See [Wrike professional services](https://www.wrike.com/professional-services/).

:::
