---
title: "How to Structure Wrike for PowerPoint Status Decks: 3 Patterns"
sidebar_position: 9.2
description: "Pick the Wrike structure for a PowerPoint status deck: a portfolio parent, one project in phases, or one parent per client. See what to move and what you get."
keywords:
  - wrike slide automation patterns
  - how to structure wrike for status reports
  - wrike portfolio status deck
  - wrike project phases powerpoint
  - wrike client status report per client
  - wrike professional services reporting
  - wrike looping slides
  - wrike summary table by status
---

# How to Structure Wrike for PowerPoint Status Decks: 3 Patterns

This page answers one question: how should my Wrike be shaped so one status change builds the deck I want? Pick a pattern below, then follow its card.

Read [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md) first if the words **parent project**, **engagement**, **summary slide** and **looping slide** are new. To set the deck up, follow [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md).

:::note
Every name in the examples, such as "Q4 Client Portfolio", "Website Redesign" and "Globex", is a made-up example. Use your own names.
:::

## Which Wrike structure should I use for a PowerPoint status deck? {#which-pattern-fits-you}

Choose the structure by what one deck should cover: several projects, one project phase by phase, or one client at a time.

| What should one deck cover? | Use | Wrike shape |
| --- | --- | --- |
| Several projects for one report | [Pattern A: portfolio parent](#pattern-a) | One parent with many engagements |
| One project, phase by phase | [Pattern B: project in phases](#pattern-b) | A project with phases, such as "Customer Portal (phases)" |
| One client at a time | [Pattern C: one parent per client](#pattern-c) | One parent per client |

Not sure? Most teams start with Pattern A.

For the setup details that all three patterns share, see the how-to: [mapping fields and list descriptions](./slide-automation.md#step-2a-map-placeholders-to-wrike-fields), [the trigger status and folder scope](./slide-automation.md#step-4-create-or-edit-the-automation), [leaving engagements out with a checkbox](./slide-automation.md#step-7-optional-filter-projects-with-a-checkbox-field) and [designing the PowerPoint](./slide-automation.md#part-0-prepare-your-powerpoint).

## How do I build one deck for a portfolio of client projects? (Pattern A) {#pattern-a}

Make one parent project that holds one sub-project for each engagement, then move the parent into the trigger status.

**Use it when:** you review many engagements in one meeting or report.

![The Wrike table view of the Q4 Client Portfolio parent project with its five engagements and, under four of them, the milestones Kick-off, Design sign-off and Go live.](/img/wrike_slide_automation/wrike_00_tree.png)

![Four slides from the Pattern A deck: the Q4 Client Portfolio title slide, the Portfolio summary with one row per engagement grouped as Delivered, In flight and Pipeline, and the two looping slides for Website Redesign, an engagement overview and its milestones table. The looping pair repeats for four engagements.](/img/wrike_slide_automation/pattern_A_deck.png)

The deck, slide by slide:

| # | Slide | Role | Filled from |
| --- | --- | --- | --- |
| 1 | Title | Ordinary | The parent: Q4 Client Portfolio and its Report date |
| 2 | Agenda | Ordinary | Typed in PowerPoint |
| 3 | Portfolio summary | Summary | One row per engagement, grouped by status |
| 4-11 | Engagement overview + Milestones | Looping, repeats as a pair | Each engagement: Website Redesign, ERP Rollout, Data Migration, Mobile App Launch |
| 12 | Next steps | Ordinary | Typed in PowerPoint |


- **You move:** the parent project, Q4 Client Portfolio, into the trigger status, for example Create Status Deck.
- **Rows are:** the engagements, one summary row each, such as Website Redesign and ERP Rollout. Each row goes to the table that lists its status. Security Audit has its "Include in report" box cleared, so it has no row.
- **Looping slides are:** one overview slide and one milestones slide for each engagement. The milestones, such as Kick-off, Design sign-off and Go live, are sub-projects of the engagement. They fill one row each of the milestones table.

**Do:**

- Use one parent project for each deck, and keep only engagements directly under it.
- Give every engagement a clear, short name. The name prints in headings and table cells, so long names with dates and codes wrap and overflow.
- Use a **Checkbox** field such as "Include in report" to leave an engagement out of the deck.

**Don't:**

- Don't spread one report over several unrelated parents. The deck reads the direct children of one parent.
- Don't change an engagement's status just to hide it. Status is for routing, so hiding by status drops it from the summary but not from the looping slides.

**If you move the wrong item:** moving an engagement such as Website Redesign gives a deck of its milestones, not of the portfolio.

## How do I build a status deck for one project, phase by phase? (Pattern B) {#pattern-b}

Make the project the parent and each phase a sub-project, then move the parent into the trigger status. The summary reads as a phase tracker.

**Use it when:** one large client project needs a deck that shows where each phase stands.

![Pattern B: one project, Customer Portal (phases), with Discovery, Build and Handover as sub-projects.](/img/wrike_slide_automation/wrike_05_pattern_b_phases.png)

![Four slides from the Pattern B deck: the Customer Portal (phases) title slide, the summary with one row per phase grouped as Delivered, In flight and Pipeline, and the two looping slides for the Discovery phase, a phase overview and its milestones table. The looping pair repeats for three phases.](/img/wrike_slide_automation/pattern_B_deck.png)

The deck, slide by slide:

| # | Slide | Role | Filled from |
| --- | --- | --- | --- |
| 1 | Title | Ordinary | The parent: Customer Portal (phases) and its Report date |
| 2 | Agenda | Ordinary | Typed in PowerPoint |
| 3 | Phase summary | Summary | One row per phase, grouped by status |
| 4-9 | Phase overview + Milestones | Looping, repeats as a pair | Each phase: Discovery, Build, Handover |
| 10 | Next steps | Ordinary | Typed in PowerPoint |


- **You move:** the parent project, Customer Portal (phases), into the trigger status.
- **Rows are:** the phases, one summary row each. Discovery (Completed) goes to Delivered, Build (In Progress) to In flight and Handover (Planned) to Pipeline.
- **Looping slides are:** one phase page and one milestones page for each phase.

**Do:**

- Give every phase a status your tables route, so the tracker has no missing rows. See [how to design the statuses](./slide-automation.md#step-10-pick-the-statuses).
- Give every phase a short name such as Discovery, Build or Handover.
- Keep only the phases directly under the parent.

**Don't:**

- Don't use a status that people use in daily work as the trigger status. The deck would be rebuilt every time someone moves the parent through it.

**If you move the wrong item:** moving a phase such as Build gives a deck of that phase's own sub-projects, not a tracker of all phases.

## How do I build a separate deck for each client? (Pattern C) {#pattern-c}

Make one parent project for each client, with that client's engagements as its sub-projects, so each deck reads one client only.

**Use it when:** each client gets its own report.

![Pattern C: a folder named Client decks with a parent per client, Initech and Globex, each holding its engagements.](/img/wrike_slide_automation/wrike_06_pattern_c_clients.png)

![Four slides from the Pattern C deck: the Globex title slide, the summary with one row per engagement of that client, and the two looping slides for Website Redesign, an engagement overview and its milestones table. The looping pair repeats for two engagements.](/img/wrike_slide_automation/pattern_C_deck.png)

The deck, slide by slide:

| # | Slide | Role | Filled from |
| --- | --- | --- | --- |
| 1 | Title | Ordinary | The parent: Globex and its Report date |
| 2 | Agenda | Ordinary | Typed in PowerPoint |
| 3 | Engagement summary | Summary | One row per engagement of this client, grouped by status |
| 4-7 | Engagement overview + Milestones | Looping, repeats as a pair | Each engagement: Website Redesign, Support Retainer |
| 8 | Next steps | Ordinary | Typed in PowerPoint |


- **You move:** the client's parent project, for example Globex, into the trigger status. Keep the client parents in one folder, such as Client decks.
- **Rows are:** that client's engagements only, here Website Redesign (Completed) and Support Retainer (In Progress).
- **Looping slides are:** one overview slide and one milestones slide for each of that client's engagements.

**Do:**

- Keep all client parents in one folder, and scope the automation to that folder with **Folder Level** scope. See [Step 4](./slide-automation.md#step-4-create-or-edit-the-automation).
- Keep each client's engagements directly under that client's parent.
- Use the same status names across clients, so one template works for every client deck.

**Don't:**

- Don't put every client under one parent and hide the rest by hand. Use the inclusion checkbox only to leave a few engagements out.

**If you move the wrong item:** moving one engagement instead of the client's parent gives a deck of that engagement's milestones, not of the client.

## What happens to loose tasks in a parent project? {#loose-tasks}

A loose task directly inside the parent is treated like any other engagement, so it always gets looping slides, and it gets a summary row only if its status is routed to a table.

Everything directly inside the parent counts as an engagement, whether it is a sub-project or a task. A task with a status such as New, which no table lists, gets no summary row but still gets its looping slides. That is the reason to keep loose tasks out of the parent. The two tasks below have no place in a status deck, yet each would get its own slides.

![A parent that holds two loose tasks, Book meeting room and Send weekly email, next to two projects. The tasks are boxed.](/img/wrike_slide_automation/wrike_08_loose_tasks.png)

See [what happens to a loose task](./slide-automation-reference.md#what-happens-to-a-loose-task-inside-the-parent) in the reference for the details.

:::tip Need help?

TurboDocx can set up slide automation and your template with you: [Contact us](https://www.turbodocx.com/contact).

Wrike's own services team can help you shape your Wrike spaces, workflows and custom fields. See [Wrike professional services](https://www.wrike.com/professional-services/).

:::

## Related pages

- [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md)
- [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md)
- [Slide Automation Reference](./slide-automation-reference.md)
- [Wrike Integration Troubleshooting & FAQ](./troubleshooting.md)
