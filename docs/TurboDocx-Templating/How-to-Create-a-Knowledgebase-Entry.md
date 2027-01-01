---
title: How to Create a Content Library Entry
sidebar_position: 5
description: Step-by-step guide to creating content library entries in TurboDocx. Store reusable content variables for document generation workflows.
keywords:
  - content library entry
  - reusable content
  - turbodocx content library
  - knowledgebase entry
  - variable storage
  - document workflow
  - content management
---

Save content you use again and again, such as your company name, a rate or a standard scope section, as a content library entry. TurboDocx then fills it into any template that has a variable with the same name. The Content Library used to be called Knowledgebases.

<div className="dx-meta">

- **About 3 minutes**
- You need: the **Administrator** or **Contributor** role, to create, edit or delete entries
- The content you want to reuse
- The name of the variable it should fill, such as `{Scope}`

</div>

## Step 1: Start a New Entry {#step-1-navigate-to-and-create-a-knowledgebase-entry}

1. In the left menu, under **Documents**, click **Content Library**.

![The left menu with Content Library highlighted](/img/how_to_create_knowledgebases/step_1.png)

2. At the top of the page, click **New**.

![The Content Library page with the New button highlighted](/img/how_to_create_knowledgebases/step_2a.png)

3. If a **New Variable** window opens, click **Create New Variable**.

The form opens on the right side of the screen.

## Step 2: Enter the Information

1. In **Name**, type a name that tells other people what the entry contains.
2. In **Default Value**, type the content. For formatted text, an image or a date, click the three dots in the box and choose an option. See [Variable Entries](./Additional-Information.md#variable-entries) for what each one does.
3. Open **Advanced Settings**.
4. In **Placeholder**, type the variable name your templates use, such as `Scope`. TurboDocx adds the `{brackets}` for you.
5. To help others find and understand the entry, add **Tags** and a **Description**. Both are optional.
6. Click **Submit**.

![The entry form with the Name and Placeholder boxes, the three dots in the Default Value box and the Submit button highlighted](/img/how_to_create_knowledgebases/step_8.png)

:::note The placeholder is what fills your templates
When it is the same as a variable in a template, TurboDocx puts this entry in that variable for you. You can still change it in each document.

It can't contain spaces. Use only letters, numbers, hyphens and underscores, and start and end with a letter or number. Each placeholder can be used once in your organization's content library.
:::

An entry can also contain variables of its own, such as `{CustomerName}` inside a standard paragraph. See [Subvariables](./Additional-Information.md#subvariables).

## Step 3: Find and Manage Your Entries {#step-3-search}

After you click **Submit**, you are back on the **Content Library** page, and your entry is in the list. To find it later, type in **Search**. TurboDocx looks in the name, tags and content.

![The Content Library page with the list of entries and the search box highlighted](/img/how_to_create_knowledgebases/step_2b.png)

From here you can also:

- **Change an entry.** Click the three dots at the end of its row, then **Edit**.
- **Delete entries you no longer need.** Tick them, then click **Delete**.
- **Organize your tags.** Click **Manage Tags**.

<span id="finished"></span>

## What's Next

- [Create a template](./How-to-Create-a-Template.md): add a variable with the same name as your placeholder.
- [Create a deliverable](./How-to-Create-a-Deliverable.md): generate a document that uses your entry.
