---
id: PAT-008
title: Dialogs
version: 1.1.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [PAT-002@1.4.1, DOC-004@1.4.1, QA-001@1.8.0]
related: [CMP-002, CMP-015, CMP-020, CMP-021, CMP-022, CMP-030, GOV-004, PAT-006, PAT-007, PAT-009]
---

# Dialogs

## Scope

A dialog appears on top of the page to ask for a short input, confirm a decision or show information that belongs to the current task. This document sets when to use a modal, a side panel or a popover, and how each opens and closes. The components are [CMP-020] Modal, [CMP-021] Side panel and [CMP-022] Popover, tooltip and toggletip.

## Choosing a container

| Container | Blocks the page | Use when | Do not use when |
|---|---|---|---|
| Modal ([CMP-020]) | Yes | The user must answer before the task continues: a confirmation, a short form of up to about six fields, an urgent error about their own action. | The user needs to look at the page to answer, or the content is long. |
| Side panel ([CMP-021]) | No, or partly on narrow screens | The user edits or inspects an item while keeping the page in view: item details, a longer form, filters ([PAT-007]). | The task needs the full width, such as a wide table. |
| Popover ([CMP-022]) | No | A few controls or a short explanation tied to one element, closed by clicking elsewhere. | The content includes a form that must be submitted. |
| Page | Not applicable | The task is long, has several steps or is done often. | Never replace a page with a full-screen modal. |

## Rules

- A dialog opens only after a user action, direct or indirect, such as closing a page with unsaved changes ([PAT-002]). Messages the system starts on its own use a notification ([PAT-009]).
- One modal never opens another modal. If a step in a modal needs its own confirmation, the task belongs on a page or in a side panel.
- The title names the task or the question: "Delete 3 contracts?", not "Confirmation". Action labels name the action: "Delete", "Add member". Not "OK" or "Done" ([DOC-004]).
- A confirmation states what will happen and what cannot be undone. A destructive action uses the danger variant and its button repeats the verb of the title.
- A dialog that changes data follows the save model in [PAT-002]. A form inside it follows [PAT-006].

## Closing

| Variant | Ways to close |
|---|---|
| Passive modal, popover | Close button, Escape, click outside |
| Transactional and danger modal | Primary action, Cancel, close button, Escape. A click outside does not close it, so typed data is not lost. |
| Side panel | Close button, Escape, the commit actions in a form panel |

Closing without the primary action discards the changes in the dialog. When the user has typed data, closing asks for confirmation first ([PAT-002]).

## Accessibility

- When a modal opens, focus moves to the first field, or to the least destructive action when there is no field. Focus stays inside the modal until it closes.
- When any dialog closes, focus returns to the element that opened it.
- The dialog has an accessible name from its title ([QA-001]).

## Verification

- Every modal in a flow can be reached and closed with the keyboard, and focus returns to its trigger.
- No flow opens a modal from a modal.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-020]: ../10-components/CMP-020-modal.md
[CMP-021]: ../10-components/CMP-021-side-panel.md
[CMP-022]: ../10-components/CMP-022-popover.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[PAT-002]: PAT-002-save-and-collection-patterns.md
[PAT-006]: PAT-006-forms.md
[PAT-007]: PAT-007-filtering.md
[PAT-009]: PAT-009-notifications.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
