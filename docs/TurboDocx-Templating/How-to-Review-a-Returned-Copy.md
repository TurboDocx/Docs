---
title: How to Review a Returned Copy
sidebar_label: Review a returned copy
sidebar_position: 6.5
description: When a client sends back a Word copy of your document with edits or comments, compare it with your version, accept or reject each change, and save the result as a new version or a new document.
keywords:
  - review a returned copy
  - redline review
  - tracked changes
  - client edits
  - compare documents
  - accept changes
  - reject changes
  - resolve comment
  - remove comment
  - new version
  - deliverable review
  - returned document
  - word comments
---

# How to Review a Returned Copy

A client sent your document back as a Word file with edits and comments. Compare it with your version, accept or reject each change, and save the result.

TurboDocx finds **every** change, including edits the client made without turning on Track Changes in Word.

<span id="what-youll-learn"></span>
<span id="before-you-start"></span>

<div className="dx-meta">

- **About 5 minutes**, plus the time to read the changes
- You need: the returned copy as a **Word (.docx)** file
- The original document, made in TurboDocx (a deliverable)

</div>

You can also [start the review from the AI Assistant](#review-from-the-ai-assistant), without finding the document first.

## Step 1: Open the Document the Client Edited {#step-1-open-the-document-the-client-edited}

1. In the left menu, under **Documents**, click **Deliverables**, then **Completed**.
2. Click the document you sent to the client. Its preview page opens.
3. Above the preview, on the right, click **Manage**.

![The deliverable preview page with the Manage button highlighted](/img/how_to_review_a_returned_copy/manage_button.png)

4. Click **Review a returned copy**.

![The Manage menu open, with Review a returned copy highlighted](/img/how_to_review_a_returned_copy/review_returned_copy_item.png)

## Step 2: Upload the Copy You Got Back {#step-2-upload-the-copy-you-got-back}

1. In the **Review a returned copy** window, click **Upload a file** and pick the Word file. If your organization uses Google Drive or SharePoint, you can pick it from there instead.

![The Review a returned copy window with the Upload a file button highlighted](/img/how_to_review_a_returned_copy/upload_a_file.png)

2. Check the sentence that says which document and version the copy came from, for example *This is a copy of Contoso Ltd SOW, made from version 2.* It also counts the tracked changes and comments. If you picked the wrong file, click **Change**.
3. Click **Compare**.

![The window confirming which document the copy came from, with the Compare button highlighted](/img/how_to_review_a_returned_copy/compare.png)

:::note
If TurboDocx can't tell which document the copy belongs to, it asks you to choose one. If the file does not look like the document you started from, it warns you before comparing. If nothing changed, it tells you the copy matches your document, and there is nothing to review.
:::

## Step 3: Read the Review Page {#step-3-read-the-review-page}

Your document is on the left. Every change and comment has a **card** on the right, next to the part of the page it belongs to.

![The review page with the document on the left and the change and comment cards on the right](/img/how_to_review_a_returned_copy/review_page.png)

The line at the top tells you what was compared and how much changed.

![The summary line at the top of the review page highlighted](/img/how_to_review_a_returned_copy/review_header.png)

On the page:

- Added text is **underlined** and removed text is ~~struck through~~.
- A **solid** bar in the left margin marks a change the client tracked in Word.
- A **dashed** bar marks a change they made **without tracking**. TurboDocx found it by comparing the two files.

Each change card tells you:

- What kind of change it is, for example **Field: Total fee** or **Edited without tracking**.
- Who made it and when, if Word recorded that.
- A short summary in plain words, marked with the TurboDocx logo.
- The exact change, for example *Replace "$35,000.00" with "$42,000.00"*.
- What happens when you save, for example *Total fee becomes $42,000.00 when you save.*

![A change card for the Total fee field, showing the author, the summary, the exact change and what happens on save](/img/how_to_review_a_returned_copy/card_fee.png)

:::warning
The short summaries are written by AI and can be wrong. The marked changes on the page and the *Replace ... with ...* line are always exact. When in doubt, trust those.
:::

<details>
<summary>Optional: show only some changes <small>1 min read</small></summary>

### Show only some changes {#step-6-show-only-some-changes-optional}

On a long document, use the filter at the top left to see one kind of change at a time.

![The filter at the top left of the review page, showing All changes, highlighted](/img/how_to_review_a_returned_copy/filter.png)

Each option shows how many changes it has. For example:

- **Not decided yet**: what is left to do.
- **Edited without tracking**: changes the client did not mark in Word. Worth a careful look.
- **Fields**: changes to values such as a fee, a date or a client name.
- **Comments**: only the comments.

![The filter open, listing All changes, Not decided yet, Edited without tracking, Fields, Template wording and Comments with their counts](/img/how_to_review_a_returned_copy/filter_open.png)

Use the **up** and **down** arrows next to the filter to move from one change to the next.

</details>

## Step 4: Accept or Reject Each Change {#step-4-accept-or-reject-each-change}

On each change card, click **Accept** to keep the client's change, or **Reject** to keep your original wording. You can also right-click a marked change on the page.

![A change card with the Accept button highlighted](/img/how_to_review_a_returned_copy/accept.png)

The card shrinks to one line that says what you decided.

![The decided card now showing Accepted Total fee on one line](/img/how_to_review_a_returned_copy/accepted_line.png)

To change your mind, click **Undo** on that line. The **Undo** at the bottom of the page takes back your last decision.

![A decided line with its Undo button highlighted](/img/how_to_review_a_returned_copy/undo.png)

To decide many at once, click **Accept all** at the top of the page, then choose to accept or reject them all. The button shows how many changes it covers, and only acts on the ones that match your filter.

<details>
<summary>Optional: use the keyboard <small>1 min read</small></summary>

### Move faster with the keyboard {#step-7-move-faster-with-the-keyboard-optional}

Click anywhere on the document page first. Then use these keys:

| Key | What it does |
|-----|--------------|
| **J** | Go to the next change you haven't decided |
| **K** | Go to the previous change you haven't decided |
| **A** | Accept the current change, or resolve the current comment |
| **R** | Reject the current change, or remove the current comment |
| **U** | Undo your last decision |

The current card has a colored bar down its left side.

![The current card with a colored bar on its left after pressing J](/img/how_to_review_a_returned_copy/keyboard_current.png)

Press **R** and the card shrinks to a **Rejected** line, just as if you had clicked the button.

![The card after pressing R, now a single Rejected Template wording line](/img/how_to_review_a_returned_copy/rejected_line.png)

</details>

## Step 5: Resolve or Remove Each Comment {#step-5-resolve-or-remove-each-comment}

On each comment card, choose what happens to the comment in the saved file. Neither button changes your text.

| Button | What it does to the saved file |
|--------|-------------------------------|
| **Resolve** | Keeps the comment and marks it as resolved, the same as **Resolve** in Word. |
| **Remove comment** | Deletes the comment. |

![A comment card asking for fifteen business days, with the Resolve button highlighted](/img/how_to_review_a_returned_copy/resolve.png)

![A comment card with the Remove comment button highlighted](/img/how_to_review_a_returned_copy/remove_comment.png)

:::note
A comment often asks for a change, such as *Can we make this fifteen business days?* Resolving it does **not** make that change for you. If you agree, make the edit in your document afterwards.
:::

## Step 6: Save Your Review {#step-8-save-your-review}

Nothing is saved until you finish this step.

1. When every change and comment is decided, click **Review and save** at the bottom right. Until then, that spot says *Decide N more to save*.

![The bottom of the review page with the Review and save button highlighted](/img/how_to_review_a_returned_copy/review_and_save.png)

2. Check the summary: how many changes you accepted and rejected, and which fields get a new value. To look again first, click **Back to review**.

![The Save your review window showing 1 accepted, 1 rejected and the Total fee field that updates](/img/how_to_review_a_returned_copy/save_recap.png)

3. Under **Save as**, pick one:

   - **New version of** your document. This is the usual choice. Your document keeps its name and history, and the reviewed copy becomes its newest version.

   ![The New version option and the Save new version button highlighted](/img/how_to_review_a_returned_copy/save_as_version.png)

   - **New document**. Saves the reviewed copy as a separate document, with a name you choose. It won't be linked to the original.

   ![The New document option selected, with a name field below it](/img/how_to_review_a_returned_copy/save_as_new_document.png)

4. Click **Save new version** or **Save as new document**.

TurboDocx opens the saved document and confirms it, for example *Saved as version 3 of Contoso Ltd SOW*.

:::note
If someone saved a newer version of the document after the client's copy was made, **New version** is not available. Click **Compare with your latest version** to review the copy against the newest version instead.
:::

## Review from the AI Assistant

You can start the same review from the [AI Assistant](../How-to-Use-the-AI-Assistant.md) on your home page. It finds the document for you.

1. On your home page, click the **paperclip** button and attach the copy you got back.
2. Type something like *The client sent this back. What did they change?* and send it.

![The assistant text box with the returned copy attached and the send button highlighted](/img/how_to_review_a_returned_copy/chat_attach.png)

The assistant compares the copy with the document it came from and sums up what changed. The review opens on the right side of the screen, with the same cards, buttons and keys as above.

![The review open beside the conversation, with the Review view selected](/img/how_to_review_a_returned_copy/chat_review_pane.png)

To review on a full page, click the **Open full page** button (two arrows) at the top of the panel. To see the copy as a printable page with your decisions so far, click **Print**.

![The Open full page button highlighted at the top of the review panel](/img/how_to_review_a_returned_copy/chat_open_full_page.png)

## Troubleshooting

### Why is "Review a returned copy" greyed out?

You don't have permission to edit that document. Ask an administrator.

### Why is my file refused?

Only Word (.docx) files up to 25 MB can be reviewed, and files with macros are refused. If you have a PDF or a Google Doc, save it as a Word file first.

### Why does it say the file does not look like my document?

You may have picked the wrong document or the wrong file. Click **Choose another document**, or **Compare anyway** if you are sure.

### Why can't I click Review and save?

Some changes or comments are still undecided. Pick **Not decided yet** in the filter to find them.

## What's Next

- [How to Create a Deliverable](./How-to-Create-a-Deliverable.md): make a new document from a template.
- [How to Use the AI Assistant](../How-to-Use-the-AI-Assistant.md): ask questions and get work done from your home page.
