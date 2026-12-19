---
id: PAT-002
title: Save and collection patterns
version: 1.4.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CON-002@1.5.1, DOC-004@1.4.1, QA-003@2.1.1]
related: [CMP-017, FND-004, PAT-001, PAT-005]
---

# Save and collection patterns

## Save model

Every page and drawer that changes data declares one save model.

| Model | Behavior | Use when |
|---|---|---|
| Implicit save | Each change is saved as the user makes it. No save button. | Default for new work. Saving is fast and each change is safe to keep on its own. |
| Explicit save | Changes are kept only when the user selects a commit action. | Saving is slow, changes must be committed together, or the change starts a workflow. |

A product that uses explicit save for most of its pages keeps it consistently and moves to implicit save over time, telling users about the change.

### Elements of an explicit save page or drawer

| Element | Required | Rule |
|---|---|---|
| Cancel | Yes | Closes the page or drawer without saving, creating or submitting. |
| Commit action | Yes | Saves, may start a workflow, and closes the page or drawer. Labels below. |
| Save | Only for objects edited over a long period | Saves without closing and without starting a workflow. May be a menu with Save and Save and close. |
| Timestamp | When Save is present | Shows when the object was last saved. |

### Commit action labels

| Label | Use |
|---|---|
| Update | Saves an existing object and closes. No workflow starts. |
| Submit | Saves, starts a workflow and closes. Use a more specific verb when one exists, such as Send, Publish or Approve. |
| Create | Saves a new object and closes. No workflow starts. |
| Create and new | Saves the new object and opens an empty form for the next one. Use when users create several objects in a row. |

Labels follow [DOC-004].

### Save feedback

| State | Display |
|---|---|
| New, not yet saved | No timestamp. |
| Saving | "Saving..." with a short progress indication. |
| Saved | "Saved 1 minute ago", updated after each save. |

When a commit action closes the page or drawer, a toast notification confirms the result on the page the user returns to.

### Unsaved changes

The user is warned before leaving a page or closing a drawer with unsaved changes. In-app navigation uses the unsaved changes dialog. Closing the browser tab uses the browser's own warning.

### Recovery

- Pages where users make many edits provide undo and redo.
- Objects that are edited over a long period, or by several users, provide version history with restore.

## Choosing a collection component

A collection shows many records. The component is chosen by the user's task, not by the shape of the data.

| User task | List | Table | Data grid |
|---|---|---|---|
| Scan and compare many records | No | Yes | Yes |
| Read records in rows and columns | No | Yes | Yes |
| Find patterns in values | No | Yes | Yes |
| See the most relevant items first, with little metadata | Yes | No | No |
| Read one record on its own, without column headers | Yes | No | No |
| Use on mobile with reflowing layout | Yes | No | No |
| Show badges, avatars or status indicators per record | Yes | Yes | No |
| Edit one record, or one cell now and then | No | Yes | No |
| Edit many cells across the data set frequently | No | No | Yes |
| Work mainly with the keyboard | No | Yes | Yes |
| Work with hierarchical data or nested headers | No | Partly | Yes |
| Totals that update when values change | No | No | Yes |

When two components fit, choose the one with the lower learning cost unless the user works with the collection every day, in which case choose the more efficient one. The data table ([CMP-017]) supports rows nested below a row and editing in single cells.

## Saved views

A saved view stores how a user looks at a collection: filters, sort order, visible columns, column order, column widths, pinned columns, grouping and row size ([FND-004]). A collection that users filter or rearrange regularly offers saved views. The view selector sits above the collection and shows the name of the current view.

| View | Set by | Who can change it |
|---|---|---|
| Role preset | The template specification ([PAT-001]), one per role that uses the collection | An administrator |
| Shared view | An administrator, shared with one or more roles | An administrator. Users can save a copy. |
| Personal view | The user | The user, who can rename or delete it and set it as their default |

1. Views use explicit save. Changes to filters or columns mark the view as modified in the selector and are kept only when the user selects Save view or Save as new view. Leaving the page keeps the modified state for the session and does not show the unsaved changes warning.
2. "Reset to default" returns the collection to the user's default view, or to the role preset when the user has none.
3. The layout never changes on its own based on what the user did. A suggested change to a view is shown as a proposal that the user accepts or dismisses.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-017]: ../10-components/CMP-017-data-table.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[PAT-001]: PAT-001-page-templates.md
