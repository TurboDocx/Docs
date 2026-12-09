---
title: How Slide Automation Builds a Deck from Wrike
sidebar_position: 9.1
description: Understand how one PowerPoint template and one Wrike parent project become a full deck, with summary tables, repeated project slides and ordinary slides.
keywords:
  - how wrike slide automation works
  - wrike powerpoint deck
  - wrike summary slide
  - wrike looping slide
  - wrike parent project sub-projects deck
  - wrike status report powerpoint
---

# How Slide Automation Builds a Deck from Wrike

Slide automation turns **one PowerPoint template** and **one Wrike parent project** into **one deck**. This page explains the ideas behind it. Once they click, the setup steps and the design patterns are much easier to follow.

- To set it up, follow [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md).
- To design your projects and slides well, read [Slide Automation Patterns](./slide-automation-patterns.md).
- To look up a message or a limit, see the [Slide Automation Reference](./slide-automation-reference.md).

## What are the three kinds of slide?

Every slide in your template has one of three jobs.

| Kind of slide | What it does | How many |
| --- | --- | --- |
| **Ordinary slide** | Stays as it is. Placeholders on it are filled once, with the **parent** project's values. | As many as you like. |
| **Summary slide** | Holds tables that get **one row for each project**, grouped by status. | One per template. |
| **Looping slide** | Is **copied once for each project**, and each copy shows that project's own values. | Up to 20 per template. |

You choose the summary slide and the looping slides on the template's **Details** page. Everything else is an ordinary slide.

![A finished deck: a title slide, an agenda, one summary slide, four projects each with two looping slides, and a closing slide](/img/wrike_slide_automation/deck_overview.png)

In this deck:

- The first two slides and the last slide are ordinary slides.
- Slide 3 is the summary slide.
- Slides 4 and 5 are looping slides. They appear once for each of the four projects, so the deck has eight looping slides.

## How does a Wrike parent project become a deck?

The Wrike item that triggers the automation is the **parent**. Its direct children (sub-projects, and tasks placed directly inside it) are the items that appear in the deck. For a professional services team this is usually a portfolio project with one sub-project for each engagement.

```mermaid
flowchart TD
    A["Wrike parent project<br/>(triggers the automation)"] --> B["Sub-project A<br/>status: Completed"]
    A --> C["Sub-project B<br/>status: In Progress"]
    A --> D["Sub-project C<br/>status: Planned"]
    B --> E["Summary slide<br/>rows routed by status"]
    C --> E
    D --> E
    E --> F["Delivered table"]
    E --> G["In flight table"]
    E --> H["Pipeline table"]
    B --> I["Looping block<br/>copied for A"]
    C --> J["Looping block<br/>copied for B"]
    D --> K["Looping block<br/>copied for C"]
    A --> L["Title slide<br/>filled once from the parent"]
```

The diagram shows two separate jobs.

1. **The summary slide** reads every included project and puts it in a table row. The project's **Wrike status** decides which table gets the row.
2. **The looping block** is copied once for each project. Each copy reads only that project's values.

The title slide, the agenda and any closing slide are not part of either job. They are filled once.

In Wrike, the parent and its sub-projects look like this.

![Wrike table view of the Q4 Client Portfolio project, with the project name and its four sub-projects highlighted](/img/wrike_slide_automation/wrike_01_portfolio_subprojects.png)

## Where does each placeholder get its value?

A placeholder is a name in braces, such as `{project_name}`. You map each placeholder to a Wrike field in the template. Where the placeholder **sits** decides whose value it takes.

| Where the placeholder is | Whose value it shows |
| --- | --- |
| On a title slide or any ordinary slide | The **parent** project's value. |
| On a looping slide | **Each project's** own value, one per copy. |
| In a summary table row | **Each project's** value, one row per project. |

So `{portfolio_name}` on the title slide prints the parent's value, such as "Q4 Client Portfolio". `{project_name}` on a looping slide prints "Website Redesign" on the first copy, "ERP Rollout" on the second, and so on.

![A title slide where the placeholder shows the parent project's name and the report date](/img/wrike_slide_automation/title_slide.png)

![A looping slide filled with one project's name, client, owner, due date and scope, with a coloured status badge](/img/wrike_slide_automation/looping_slide.png)

:::tip
The same placeholder can sit on an ordinary slide and on a looping slide. The ordinary slide then shows the parent's value, and every looping copy shows its own project's value.
:::

## How do summary tables route projects?

A summary slide can hold several tables. Each table has a **tag** and a list of **Wrike statuses**.

- The tag is the table's name on the slide. You set it as the table's alt-text or its shape name in PowerPoint.
- The statuses decide which projects land in the table. A project goes to the table that lists its status.

A status can be listed in **one table only**, so a project never appears twice. A project whose status is in no table is left out of the summary.

The status is the one you set on the project in Wrike.

![Wrike table view with the Status column highlighted](/img/wrike_slide_automation/wrike_02_statuses.png)

![A summary slide with three tables, one for delivered work, one for work in flight and one for the pipeline](/img/wrike_slide_automation/summary_three_tables.png)

## What happens when a table has too many rows?

A table grows downward as rows are added. TurboDocx watches for the bottom of the slide:

- When the rows **fit**, nothing changes.
- When they **do not fit**, the summary continues on extra slides. Each extra slide repeats the table's header row. A heading above a table is printed once, where that table starts. Shapes below a table that continues wait for the next page, so the order stays the same.
- When you turn **Continue long tables on extra slides** off, the rows that fit stay and the rest are left out.

![The second page of a long summary: the table header repeats, and the next table starts below it](/img/wrike_slide_automation/overflow_page2.png)

## What happens to several looping slides in a row?

Looping slides that sit next to each other form one **block**. The whole block repeats for the first project, then the whole block repeats for the second, and so on. The slides of one project stay together.

Looping slides that are **not** next to each other are separate blocks. Each block repeats on its own, in place.

```mermaid
flowchart LR
    subgraph T["Template"]
        direction LR
        T1["Slide 1<br/>Title"] --> T2["Slide 2<br/>Summary"] --> T3["Slide 3<br/>Loop"] --> T4["Slide 4<br/>Loop"] --> T5["Slide 5<br/>Closing"]
    end
    subgraph D["Deck for two projects"]
        direction LR
        D1["Title"] --> D2["Summary"] --> D3["A: slide 3"] --> D4["A: slide 4"] --> D5["B: slide 3"] --> D6["B: slide 4"] --> D7["Closing"]
    end
    T --> D
```

Slides 3 and 4 are next to each other, so they repeat together. The result reads "project A, project A, project B, project B", never "slide 3, slide 3, slide 4, slide 4".

## What does a looping slide do with Wrike sub-projects?

A looping slide is filled from one project. If the slide has a **table**, you can also choose where its rows come from:

- By default the table's placeholders read the project's own fields.
- You can switch a table to **read the project's sub-projects, one row each**. Then a project's milestones, for example, become the rows of a table on that project's slide.
- You can limit those rows with a Checkbox field, so only ticked sub-projects appear.

![The Milestones looping slide: a table with one row for each of the project's sub-projects](/img/wrike_slide_automation/looping_milestones_slide.png)

## Which projects are included?

Every direct child of the parent is included unless you choose a **Project Inclusion Field**. That field is a Wrike Checkbox. When it is set, only projects with the box ticked appear, in both the summary and the looping slides.

## What stays the same on every page?

Footers, slide numbers and dates stay put. When the summary continues on extra slides, these repeat on every page. Your slide design carries through.

## Where to go next

- [Slide Automation Patterns](./slide-automation-patterns.md) shows recommended Wrike and PowerPoint structures.
- [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md) walks through the setup.
- [Slide Automation Reference](./slide-automation-reference.md) lists every message and limit.
