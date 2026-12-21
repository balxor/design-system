---
id: PAT-010
title: Disabled and read-only states
version: 1.1.4
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CON-003@1.10.4, FND-002@2.0.0, QA-001@1.7.0]
related: [CMP-002, CMP-004, CMP-005, CMP-006, CMP-007, CMP-008, CMP-015, CMP-028, CMP-029, CMP-030, CMP-034, GOV-004, PAT-001, PAT-006]
---

# Disabled and read-only states

## Scope

A control can be unavailable for three reasons: a condition is not met yet, the user may view but not change the value, or the user has no permission to see it. Each reason has its own state. This document sets which state to use and how it looks and behaves. [CON-003] requires every component to show the states that apply to it.

## Choosing a state

| State | Use when | The user can read it | Keyboard |
|---|---|---|---|
| Disabled | A condition is not met yet and the user can meet it, such as a required field still empty or no rows selected. | Not reliably; disabled text does not meet contrast requirements | Not reachable |
| Read-only | The value matters to the user but cannot be changed now: a process is running, another user holds a lock, or the user's role allows viewing only. | Yes; text keeps full contrast and is read by screen readers | Reachable, value can be selected and copied |
| Hidden | The user's role does not allow the action or the content at all. | No; the control is not shown | Not present |

- Do not use disabled for information the user needs to read; use read-only.
- Do not turn a disabled control into a read-only one because the whole page is in a view mode. A control that is disabled for a reason stays disabled.
- Do not use read-only to show static information that is never editable. Show it as text, for example in a structured list ([CMP-034]).

## Disabled

- Uses the disabled tokens of the component (`text-disabled`, `icon-disabled`, `border-disabled`), not an opacity change, so the result is the same in every theme ([FND-002]).
- No hover state; the cursor is `not-allowed`.
- The reason is shown when it is not obvious: helper text next to a disabled field, or a tooltip on the element that wraps a disabled button. When a disabled control blocks the main action of a page, an inline warning notification says how to enable it ([CMP-015]).
- Primary actions in long forms stay enabled; [PAT-006] sets when a form may disable its primary action.

## Read-only

- The field background blends with the layer behind it, and the border becomes subtle.
- Text, values and content icons keep the colors of the enabled state and meet 4.5:1 contrast ([QA-001]).
- Icons that signal an interaction, such as a chevron, a calendar or a clear button, use `icon-disabled`. The cursor is the default arrow.
- Structure and spacing stay the same as the enabled state, so switching between edit and view does not move the layout.
- When a value is empty, show "None" or "Not set" instead of placeholder text, which would read as an instruction.
- The page says why the content is read-only when the user expects to edit it, for example "Locked while another user is editing" or "View only. Ask an administrator for edit access".

## Hidden

- Actions the user's role cannot perform are not shown. A page never shows a button that always fails for that user.
- Hiding is decided by permission on the server. The interface hides the control; the server still rejects the action.

## Accessibility

- Disabled native controls use the `disabled` attribute. Read-only text fields use `readonly`; read-only selection controls use `aria-readonly` and ignore changes, and stay in the tab order.

## Verification

- Every input component documents disabled and read-only states ([CON-003]).
- A read-only page can be read in full with a screen reader, and every value meets contrast requirements.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-015]: ../10-components/CMP-015-notification.md
[CMP-034]: ../10-components/CMP-034-structured-list.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[PAT-006]: PAT-006-forms.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
