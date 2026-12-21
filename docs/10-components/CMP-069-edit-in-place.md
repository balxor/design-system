---
id: CMP-069
title: Edit in place
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.7.0]
related: [CMP-004, CMP-017, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-002, PAT-006, PAT-008, QA-002, REL-001]
---

# Edit in place

## Purpose

Edit in place lets a user change one value where it is shown, such as the title of an incident or a note. Several values that belong together are changed in a form ([PAT-002]), and a value in a table in an editable cell ([CMP-017]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-076]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-075]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label, visible or only for assistive technology
2. Value
3. Pencil icon
4. Field, while editing
5. Save and Cancel buttons, while editing
6. Error text

## Variants

| Variant | Use |
|---|---|
| One line | Default. The text is selected when the field opens. |
| Several lines | For notes. Enter starts a new line, and Ctrl or Cmd with Enter saves. |
| Heading | The name of an object, with the size of a heading. The component stands inside the heading element. |

## States

- Value shown, hover and focus
- No value: a text such as "Add a note"
- Editing
- Saving: the field and the buttons wait
- Error: the value is not valid, or it was not saved
- Read-only: text without a pencil

## Sizes

sm, md and lg, with the control heights of [FND-004]. The value starts at the same place as the text above and below it. Long text breaks onto the next line.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Value | `text-primary` |
| Label and text for no value | `text-secondary` |
| Pencil | `icon-secondary`, `icon-primary` on hover |
| Value, hover | `field-hover-01` |
| Field | `field-01`, `border-strong-01` |
| Save and Cancel | `icon-primary`, `layer-hover-01` |
| Error | `support-error`, `text-error` |
| Focus | `focus` |
| Type | `body-compact-01`, `heading-05`, `label-01` |

## Accessibility

- The value is a button that gives the value and the action: "Unusual sign-in on host-sample-01, edit Incident title" ([QA-001]). The pencil is always visible, so the action does not depend on hover.
- When editing starts, focus moves into the field. After saving or canceling with the keyboard or the buttons, focus returns to the value.
- After saving, a status message says "Incident title saved". An error is announced and the field stays open with the typed text.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space on the value | Opens the field |
| Enter | Saves. In several lines it starts a new line. |
| Ctrl or Cmd with Enter | Saves, in several lines |
| Esc | Cancels and shows the old value |
| Tab | Moves to Save, then to Cancel, then out of the component |

## Content

- The text for no value is an invitation: "Add a note", not "Empty".
- The error text says what to do: "Enter a title".

## Related rules

- Leaving the field saves a valid value, as in an editable table cell ([CMP-017]). A value with an error is never lost: the field stays open.
- Spaces at the start and the end are removed. A value that did not change is not sent again.
- A change that affects others at once, such as the address of a server in production, uses a form with a button and a confirmation ([PAT-008]).
- The server checks the value and the permission again.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-017]: CMP-017-data-table.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-075]: ../01-governance/GOV-004-decision-log.md#dec-075-split-button-edit-in-place-treemap-and-event-calendar
[DEC-076]: ../01-governance/GOV-004-decision-log.md#dec-076-split-button-edit-in-place-treemap-and-event-calendar-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-008]: ../09-patterns/PAT-008-dialogs.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
