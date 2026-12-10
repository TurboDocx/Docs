---
title: Wrike Integration
sidebar_position: 1
description: Automate document generation from Wrike projects. Generate SOWs, proposals, and reports from tasks and folders with AI-powered automation.
keywords:
  - wrike integration
  - wrike document automation
  - wrike to proposal
  - wrike sow generation
  - wrike contract automation
  - wrike project documents
  - wrike ai automation
  - wrike document generation
  - wrike workflow automation
  - wrike api integration
  - wrike project reports
  - wrike presentation automation
  - wrike ai document generation
---

# Automate Document Generation from Wrike Projects

TurboDocx integrates with Wrike to automatically generate professional documents, proposals, and presentations directly from your project management data. When a task status changes in Wrike, TurboDocx can automatically create and attach documents to your projects.

:::tip See It in Action
Want to see the full workflow before diving into setup? Check out the [End-to-End Example](./signature-workflow.md) — generate a proposal and send it for signature, all from Wrike.
:::

## What You Can Create

- **Statements of Work (SOWs)**: Generate comprehensive SOWs from project folders with timelines and deliverables
- **Project Proposals**: Create proposals from opportunity data in Wrike
- **Status Reports**: Automatically generate project status reports from task data
- **Meeting Summaries**: Turn Wrike tasks into professional meeting documentation
- **Client Deliverables**: Generate client-facing documents from project information
- **Executive Summaries**: Create management reports from Wrike folder data

<br/>

## Before You Begin

:::tip Not a Wrike Admin?
This guide walks you through the entire setup process step-by-step. If you can create a task in Wrike, you can set this up!
:::

You'll need:

- Admin access to your Wrike workspace
- Admin access to your TurboDocx organization
- A template ready in TurboDocx (see [How to Create a Template](../../TurboDocx-Templating/How-to-Create-a-Template.md))
- About 5 minutes

<br/>

## How It Works

The Wrike integration uses a **status-triggered automation workflow** that you configure entirely through the TurboDocx UI:

1. **Connect Wrike** to TurboDocx using your Wrike API key
2. **Create an automation** that specifies which trigger status, folder, and template to use
3. When a task status changes to your trigger status, TurboDocx automatically generates the document
4. The finished document is attached back to the Wrike task

<br/>

## Guides

| Guide | Description |
|-------|-------------|
| [End-to-End Example](./signature-workflow.md) | Watch the full workflow in action — generate a proposal and send it for signature |
| [Setting Up a Wrike Automation](./setting-up-automation.md) | Connect Wrike and create an automation with a trigger status and folder |
| [How to Setup Document Generation Automation](./document-generation-automation.md) | Configure an automation to generate documents from a template |
| [How to Setup E-Signature Automation](./signature-automation.md) | Generate documents and send them for e-signature automatically |
| [How to Setup Static Field Mapping](./field-mapping.md) | Map Wrike custom fields (revenue, dates, etc.) directly to template variables |
| [How to Setup AI Variable Configuration](./ai-variable.md) | Configure AI-driven variables that generate content from prompts during automation |
| [How to Add a Wrike Table](./table-variable.md) | Turn a variable into a table of a folder or project's sub-items, with nesting and filtering |
| [How to Add a Wrike Image](./image-variable.md) | Pull image attachments from the triggering task or folder into your document |
| [How to Convert Documents to PDF](./convert-to-pdf.md) | Convert the first attachment to PDF when a task, project, or folder changes status, with in-place versioning |
| [How to Set Up Document Packages (Combined PDF)](./document-packages.md) | Merge every attachment on a task or project into one combined PDF and attach it back to Wrike |
| [How to Add Signature Anchors](./signature-anchors.md) | Configure signature anchor fields in your template for TurboSign |
| [How to Build a PowerPoint Status Deck from Wrike](./slide-automation.md) | Turn one PowerPoint template into a status deck with summary tables and a slide per project |
| [Status decks from Wrike: where each slide gets its data](./slide-automation-how-it-works.md) | Slide by slide, which Wrike item or field fills which part of the deck |
| [How to Structure Wrike for PowerPoint Status Decks: 3 Patterns](./slide-automation-patterns.md) | Pick the Wrike structure for your deck: a portfolio parent, one project in phases, or one parent per client |
| [Wrike Slide Automation Reference](./slide-automation-reference.md) | Symptoms and fixes, every Wrike comment the automation posts, the limits, and edge cases |
| [Troubleshooting and FAQ](./troubleshooting.md) | Common issues, solutions, and frequently asked questions |

<br/>

## Workflow Ideas

**SOW Generation:**
1. Create a project folder in Wrike with all deliverables as tasks
2. Move the folder to "Generate SOW" status
3. TurboDocx generates a comprehensive SOW from all tasks
4. Review and send to client

**Proposal Automation:**
1. Create an opportunity in Wrike with project details and pricing
2. Change status to "Generate Proposal"
3. Review the AI-generated proposal
4. Change status to "Send for Signature" for digital signing

**Weekly Reporting:**
1. Create a "Weekly Report" task linked to relevant project tasks
2. Every Friday, change the status to "Generate Document"
3. Auto-generated report appears in attachments
