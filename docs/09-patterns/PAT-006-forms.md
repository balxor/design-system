---
id: PAT-006
title: Forms
version: 1.1.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [PAT-002@1.4.1, DOC-004@1.4.1, QA-001@1.6.1, FND-004@1.14.0]
related: [CMP-002, CMP-004, CMP-005, CMP-006, CMP-007, CMP-008, CMP-015, CMP-020, CMP-021, CMP-022, CMP-024, CMP-028, CMP-029, CMP-030, CMP-031, CMP-032, FND-005, GOV-004, PAT-001, PAT-004]
---

# Forms

## Scope

A form is a group of related inputs that lets the user enter data or change settings, on a page, in a side panel or in a dialog. This document covers the layout of a form, the choice of input, labels and help, validation and long forms. How a form saves, its commit labels and the unsaved changes warning are in [PAT-002]. The form layout component is [CMP-030].

## Principles

1. Ask only for data the product needs. Every field has a reason the product team can state.
2. Fill in what is already known: the current date for a start date, the user's organization, the usual quota.
3. Keep the user on one input method. A form can be completed with the keyboard alone, from the first field to the commit action ([QA-001]).
4. Group related fields under a group heading, in the order the user thinks about them.

## Layout

| Context | Layout | Commit actions |
|---|---|---|
| Page | One column, on the grid ([FND-004]). Field width follows the expected length of the value. | Bottom of the form, primary action first on the left. |
| Side panel ([CMP-021]) | One column, full width of the panel. | Pinned at the bottom of the panel, full width, primary action on the right. |
| Dialog ([CMP-020]) | One column. At most about six fields; a longer form uses a side panel or a page. | Bottom of the dialog, full width, primary action on the right. |
| Multistep page | One column per step, with a progress indicator ([CMP-032]). | Bottom of the step: Back on the left, Next or the commit action on the right. |

- Labels sit above their fields. Fields placed side by side align at the top of the field, not the label.
- Commit actions are never pinned to the top of a form. On long pages they may sit in a footer pinned to the bottom of the viewport.
- The form heading uses `heading-03` in a page and `heading-compact-02` in a panel or dialog; group headings use `heading-compact-01` ([FND-005]).
- Space between fields is `spacing-06`; space between groups is `spacing-08` ([FND-004]).

## Choosing an input

| Data | Input |
|---|---|
| A few words, a name, an address | Text input ([CMP-004]) |
| Several lines of text | Text area ([CMP-004]) |
| One choice from two to five options | Radio buttons ([CMP-007]) |
| One choice from more than five options | Select or dropdown ([CMP-005]) |
| Several choices from a list | Checkbox group, or a multiselect dropdown for more than five options ([CMP-005], [CMP-006]) |
| A setting that takes effect at once | Toggle ([CMP-008]) |
| A number within limits | Number input ([CMP-029]) |
| A date or a date range | Date picker ([CMP-028]) |
| A file | File uploader ([CMP-031]) |

## Labels and help

- Every input has a visible label of one to three words, without a colon ([DOC-004]).
- Required and optional fields: when most fields in the product's forms are required, only optional fields are marked "(optional)". When most are optional, as in configuration forms, only required fields are marked "(required)". One product uses one convention for all its forms of the same kind.
- Helper text below the label gives information the user needs to fill in the field, such as a format or a limit. It stays visible while the user types.
- Placeholder text only shows an example, such as "YYYY-MM-DD". It never holds the label or a requirement.
- A toggletip next to the label ([CMP-022]) holds background information that is useful but not needed to complete the field.

## Validation

- A field is validated when it loses focus, not while the user is still typing. The error message replaces the helper text and states what is wrong and how to fix it, for example "Enter a port between 1 and 65535" ([DOC-004]).
- On submit, errors found by the server are shown on their fields, and an inline notification at the top of the form lists them with links to each field ([CMP-015]). Focus moves to the notification.
- An error disappears as soon as the value is valid.
- The primary action stays enabled in long forms, so the user can press it and see what is missing. A short form may disable it until the required fields are filled, with helper text that says why.
- After the user submits, the primary action is disabled and shows inline loading until the result arrives, so the form is not sent twice ([PAT-004]).

## Long forms

- Progressive disclosure: fields that depend on an earlier answer appear only when that answer makes them relevant.
- Accordion sections ([CMP-024]) may group optional or advanced settings on a page. Dialogs do not use accordions.
- A multistep form splits a long task into steps with a clear order. Each step is validated before the user moves on, the user can go back without losing data, and the last step shows a summary before the commit action.
- A form that takes longer than a few minutes to complete saves a draft ([PAT-002]).

## Verification

- The form can be completed and submitted with the keyboard alone, and focus starts on the first field that needs input.
- Every field has a label, and every error is announced and linked to its field.
- The save model and commit labels follow [PAT-002].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-004]: ../10-components/CMP-004-text-input.md
[CMP-005]: ../10-components/CMP-005-select.md
[CMP-006]: ../10-components/CMP-006-checkbox.md
[CMP-007]: ../10-components/CMP-007-radio-button.md
[CMP-008]: ../10-components/CMP-008-toggle.md
[CMP-015]: ../10-components/CMP-015-notification.md
[CMP-020]: ../10-components/CMP-020-modal.md
[CMP-021]: ../10-components/CMP-021-side-panel.md
[CMP-022]: ../10-components/CMP-022-popover.md
[CMP-024]: ../10-components/CMP-024-accordion.md
[CMP-028]: ../10-components/CMP-028-date-picker.md
[CMP-029]: ../10-components/CMP-029-number-input.md
[CMP-030]: ../10-components/CMP-030-form.md
[CMP-031]: ../10-components/CMP-031-file-uploader.md
[CMP-032]: ../10-components/CMP-032-progress-indicator.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[PAT-002]: PAT-002-save-and-collection-patterns.md
[PAT-004]: PAT-004-wait-and-onboarding-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
