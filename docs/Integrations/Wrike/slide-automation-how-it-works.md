---
title: "Status decks from Wrike: where each slide gets its data"
sidebar_position: 8.5
description: See, slide by slide, which Wrike item or field fills which part of a PowerPoint status deck, and which Wrike item you move to build it.
keywords:
  - how wrike slide automation works
  - wrike powerpoint deck
  - wrike summary slide
  - wrike looping slide
  - wrike parent project sub-projects deck
  - wrike status report powerpoint
  - wrike trigger status
---

# Status decks from Wrike: where each slide gets its data

Slide automation turns **one PowerPoint template** and **one Wrike parent project** into **one deck**. This page shows, slide by slide, where each value on the deck comes from. Read it first. The setup steps and the design advice are much easier once the picture is clear.

![The Wrike tree of Q4 Client Portfolio next to the 12 slides it produces: title, agenda and next steps are ordinary, one summary slide, and two looping slides for each of four engagements. Security Audit has no slides.](/img/wrike_slide_automation/map_E_deck.png)

In this example:

- The parent project, **Q4 Client Portfolio**, fills the title slide.
- Its four ticked engagements fill the summary rows. Each one also gets its own two looping slides, in its own colour.
- **Security Audit** has "Include in report" switched off. It gets no row and no slides.
- The agenda and the next steps slide are typed once in PowerPoint. They hold no Wrike data.

| Badge | Wrike item | Slide | Example value |
| --- | --- | --- | --- |
| 1 | Parent project title and Report date | Slide 1, title | Q4 Client Portfolio, December 8, 2026 |
| 2 | The parent's engagements | Slide 3, summary rows | Website Redesign, ERP Rollout, Data Migration, Mobile App Launch |
| Colours | One engagement and its milestones | Its overview and milestones slides | Website Redesign = slides 4 and 5 |
| Dashed | Security Audit (Include in report off) | No row, no slides | Not in the deck |

To build this yourself, follow [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md).

## What do the Wrike words on these pages mean?

Wrike calls most things "projects". These pages use a few words to tell them apart.

- **Parent project**: the one project that makes one deck. It holds your engagements.
- **Engagement**: a sub-project directly inside the parent. Each engagement gets one summary row and one copy of the looping slides. A loose task placed directly in the parent counts as an engagement too, so keep only engagements there.
- **Milestone**: a sub-project inside an engagement. Milestones can fill a table on their engagement's slide, one row each.
- **Trigger status**: the Wrike status that starts the deck, for example **Create Status Deck**. It goes on the parent. It needs no table.
- **Routing status**: the status on an engagement, such as Completed, In Progress or Planned. It decides which summary table the engagement lands in.
- **Placeholder**: a name in braces on a slide, such as `{project_name}`. You map it to a Wrike field once, on the template.
- **Table tag**: the name you give a summary table in PowerPoint, such as `{delivered}`, so TurboDocx knows which table to fill.
- **Automation**: the rule that watches a Wrike folder and builds the deck when the trigger status is set. Some messages call it a **webhook**. It is the same thing.
- **Permalink**: the link Wrike gives you to a folder with **Copy link to this item**. It always opens that one folder. You paste it into the automation.
- **Folder Level and Account Level**: the automation's scope. Folder Level watches one Wrike folder and its subfolders. Account Level watches your whole Wrike account. We recommend Folder Level.
- **Recursive**: the automation's **Include subfolders and subtasks** option. It covers everything nested below the folder, not only what sits directly in it.
- **Checkbox field**: a Wrike custom field that holds a tick box, such as "Include in report".
- **Alt Text**: the hidden description every PowerPoint shape carries. In PowerPoint, right-click a table and choose **View Alt Text**. You type the table's tag there.

![Table view of the Q4 Client Portfolio parent project with its five engagements and, under four of them, the milestones Kick-off, Design sign-off and Go live.](/img/wrike_slide_automation/wrike_00_tree.png)

## What are the three kinds of slide?

Every slide in your template has one of three jobs. You choose the summary slide and the looping slides on the template's **Details** page. Every other slide is ordinary.

| Kind of slide | What it does | How many |
| --- | --- | --- |
| **Ordinary slide** | Stays as it is. Placeholders on it are filled once, with the **parent's** values. | As many as you like. |
| **Summary slide** | Holds tables with **one row for each engagement**, grouped by status. | One per template. |
| **Looping slide** | Is **copied once for each engagement**. Each copy shows that engagement's own values. | Up to 20 per template. |

## Which status does what?

A deck uses two kinds of status. They are easy to mix up.

![Two kinds of status. The trigger status on the parent, Create Status Deck, starts the deck. The routing statuses on the engagements, Completed, In Progress and Planned, pick the table.](/img/wrike_slide_automation/status_kinds.png)

- The **trigger status** is on the **parent**. It starts the deck and fills nothing.
- The **routing statuses** are on the **engagements**. Each one sends its engagement to one summary table.

"Create Status Deck" does not need a table. Every status your engagements can have does.

**You decide which status goes to which table, in TurboDocx.** You do it on the template's **Details** page, in [Step 10 of the how-to](./slide-automation.md#step-10-pick-the-statuses). Wrike does not route anything by itself.

## Slide by slide: where does each value come from?

### Title slide: filled from the parent

The title slide is an ordinary slide, so it takes the **parent's** values.

![The parent card in Wrike beside the title slide. The parent's name and its Report date field fill the title slide. The parent's status is outlined and fills nothing.](/img/wrike_slide_automation/map_A_title.png)

| Badge | Wrike item or field | Slide placeholder | Example value |
| --- | --- | --- | --- |
| 1 | Parent title | `{portfolio_name}` | Q4 Client Portfolio |
| 2 | Report date field | `{report_date}` (in "Report date: ...") | December 8, 2026 |
| Dashed | Parent status | None. It starts the run if it is the trigger status. | In Progress here |

### Summary slide, part 1: which table does each engagement go to? {#summary-rows}

Each summary table has a tag and a list of Wrike statuses. An engagement goes to the table that lists its status.

![The Wrike table view above the summary slide. The Completed row goes to the Delivered table, the two In Progress rows to the In flight table and the Planned row to the Pipeline table. The unticked Security Audit row has no arrow.](/img/wrike_slide_automation/map_B1_rows.png)

| Colour and arrow | Wrike rows | Slide table | Example values |
| --- | --- | --- | --- |
| Green | Status Completed | Delivered | Website Redesign |
| Blue | Status In Progress | In flight | ERP Rollout, Data Migration |
| Amber | Status Planned, ticked | Pipeline | Mobile App Launch |
| Grey, dashed | Security Audit, Include in report off | None | Not in the deck |

The arrows cross because Wrike lists the rows in the opposite order to the slide. Follow the colours.

- A status belongs to **one table only**, so an engagement never appears twice.
- An engagement whose status is in no table gets no summary row, and no comment tells you. It still gets its looping slides. Give every status a table.
- The "Include in report" checkbox is an optional filter. When you set it, only ticked engagements appear, in the summary **and** in the looping slides.

### Summary slide, part 2: which Wrike column fills which cell?

Each placeholder in the table's sample row is mapped to a Wrike field once, on the template.

![The Website Redesign row in Wrike above its row in the Delivered table on the summary slide. Seven numbered badges join each Wrike column to a slide cell.](/img/wrike_slide_automation/map_B2_columns.png)

| Badge | Wrike column | Slide placeholder | Example value |
| --- | --- | --- | --- |
| 1 | Name | `{project_name}` | Website Redesign |
| 2 | Client | `{client}` | Globex |
| 3 | Owner | `{owner}` | Sam Sample |
| 4 | Start date | `{start_date}` | Mar 2, 2026 |
| 5 | Due date | `{due_date}` | Jul 4, 2026 |
| 6 | Status | `{status}` | Completed |
| 7 | Next steps | `{next_steps}` | Handover pack sent to client |

The Status column does two jobs. It picks the table, and a colour rule can paint its cell. Dates print as "Mon D, YYYY" on the slide, while Wrike's own screen may print them another way.

### Engagement overview: looping slide 1

A looping slide is copied once for each engagement. Each copy shows only that engagement's values.

![The Website Redesign card in Wrike above its overview slide. Six numbered badges join the title, status, client, owner, due date and description to the slide.](/img/wrike_slide_automation/map_C_engagement.png)

| Badge | Wrike item or field | Slide placeholder | Example value |
| --- | --- | --- | --- |
| 1 | Card title | `{project_name}` | Website Redesign |
| 2 | Status | `{status}` (the shape colour comes from a **Colours & Visibility** rule) | Completed |
| 3 | Client field | `{client}` | Globex |
| 4 | Owner field | `{owner}` | Sam Sample |
| 5 | End of the date range | `{due_date}` | Jul 4, 2026 |
| 6 | Description, with bullets, nesting and numbers | `{description}` | Sign off the design; Migrate content (Blog, Help centre); 1. Test on mobile; 2. Go live |

The description keeps its bullets, its nested levels and its numbers. Put the `{description}` placeholder alone in its text box.

### Milestones: looping slide 2

A table on a looping slide can read the engagement's **sub-projects** instead of its own fields. Each sub-project becomes one row.

![The sub-projects of Website Redesign in Wrike above the Milestones slide. Four numbered columns and one numbered row group join them.](/img/wrike_slide_automation/map_D_milestones.png)

| Badge | Wrike column | Slide column | Example value |
| --- | --- | --- | --- |
| 1 | Name | Milestone, `{milestone_name}` | Kick-off, Design sign-off, Go live |
| 2 | Due date | Due, `{milestone_due}` | Mar 13, 2026; Apr 17, 2026; Jul 4, 2026 |
| 3 | Status | Status, `{milestone_status}` | Completed |
| 4 | Notes field | Notes, `{milestone_notes}` | Team confirmed; Client approved the final design; Launched on schedule |
| 5 | Each sub-project | One table row each | 3 rows |

Wrike lists the sub-projects newest first. The slide lists them oldest first.

To turn this on for a table, see Step 15 in the [how-to](./slide-automation.md#step-15-optional-fill-a-looping-table-from-sub-projects).

### Agenda and next steps: typed once

The agenda and the closing slide are ordinary slides with no placeholders. You type them in PowerPoint and they stay as drawn. They hold no Wrike data.

## What happens when a table has too many rows?

A table grows downward as rows are added. When the rows fit, nothing changes. When they do not fit, the summary continues on extra slides.

This example is a separate parent, **Large Portfolio (overflow example)**, with 26 engagements. It builds a deck of 58 slides: two looping slides for each engagement, plus six others.

![The first summary page of a large portfolio, with the Delivered table and the start of the In flight table.](/img/wrike_slide_automation/overflow_page1.png)

![The summary table continues on a second page. The heading row repeats and the In Progress rows carry on.](/img/wrike_slide_automation/overflow_page2.png)

![The Pipeline table moves to the next page with its heading.](/img/wrike_slide_automation/overflow_page3.png)

- Each extra slide repeats the table's header row.
- A heading above a table is printed once, where that table starts, and it travels with its table.
- Shapes below a table that continues wait for the next page, so the order stays the same.
- Footers, slide numbers and dates repeat on every page.
- With **Continue long tables on extra slides** switched off, the rows that fit stay and the rest are left out.

## The rule behind it all: where a placeholder sits

A placeholder is filled from a Wrike field. Where the placeholder **sits** decides whose value it shows.

| Where the placeholder is | Whose value it shows |
| --- | --- |
| On the title slide or any ordinary slide | The **parent's** value. |
| On a looping slide | **Each engagement's** own value, one per copy. |
| In a summary table row | **Each engagement's** value, one row per engagement. |

So `{portfolio_name}` on the title slide prints "Q4 Client Portfolio". `{project_name}` on a looping slide prints "Website Redesign" on the first copy and "ERP Rollout" on the second.

:::tip
The same placeholder can sit on an ordinary slide and on a looping slide. The ordinary slide shows the parent's value, and every looping copy shows its own engagement's value.
:::

## What happens to several looping slides in a row?

Looping slides that sit next to each other form one **block**. The whole block repeats for the first engagement, then the whole block repeats for the second, and so on. The slides of one engagement stay together.

Looping slides that are not next to each other are separate blocks. Each block repeats on its own, in place.

```mermaid
flowchart LR
    subgraph T["Template"]
        direction LR
        T1["Slide 1<br/>Title"] --> T2["Slide 2<br/>Summary"] --> T3["Slide 3<br/>Loop"] --> T4["Slide 4<br/>Loop"] --> T5["Slide 5<br/>Closing"]
    end
    subgraph D["Deck for two engagements"]
        direction LR
        D1["Title"] --> D2["Summary"] --> D3["A: slide 3"] --> D4["A: slide 4"] --> D5["B: slide 3"] --> D6["B: slide 4"] --> D7["Closing"]
    end
    T --> D
```

Slides 3 and 4 are next to each other, so they repeat together. The result reads "A, A, B, B", never "slide 3, slide 3, slide 4, slide 4".

## Your weekly routine

Once the setup is done, the routine is short.

1. In Wrike, open the **parent project**, for example Q4 Client Portfolio.
2. Move the **parent** into the trigger status, for example **Create Status Deck**.
3. After a short wait, find the deck attached to the parent.

![The status menu of the parent project Q4 Client Portfolio. The Create Status Deck status is boxed.](/img/wrike_slide_automation/wrike_10_trigger_status.png)

Move the **parent** project, not an engagement. If you move an engagement instead, the deck is built from that engagement's own sub-projects (its milestones).

If no deck appears, look for a **Slide Automation Failed** comment on the parent. The [reference](./slide-automation-reference.md#symptoms-and-fixes) lists every symptom and message.

## Where to go next

- [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md) walks through the setup.
- [Slide Automation Patterns](./slide-automation-patterns.md) shows recommended Wrike and PowerPoint structures.
- [Slide Automation Reference](./slide-automation-reference.md) lists every symptom, message and limit.
