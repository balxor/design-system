---
id: CMP-002
title: Button
version: 1.8.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-19
depends_on: [CMP-001@2.32.1, CON-003@1.10.1, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-003, CMP-016, CON-002, DOC-004, ENG-002, FND-001, FND-003, GOV-004, PAT-002, PAT-005, QA-002, QA-003, REL-001]
---

# Button

## Purpose

A button starts an action: it submits, saves, opens a dialog or runs a command. A control that moves the user to another page is a link (CMP-003).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The inventory in CMP-001 tracks the status.

## Anatomy

1. Container
2. Label
3. Icon (optional), after the label or alone in an icon button

## Variants

| Variant | Use |
|---|---|
| Primary | The one primary action of a screen or dialog (QA-003 DQ-26). |
| Secondary | Actions next to the primary action, such as Cancel. |
| Tertiary | Further actions in a group, with less emphasis than secondary. |
| Ghost | Actions inside toolbars, tables and dense areas. |
| Danger | An action that deletes data or cannot be undone. The label names the action, such as "Delete contract". |
| Icon only | A ghost or secondary button with an icon. A tooltip gives its name. |

## States

- Enabled
- Hover
- Active (pressed)
- Focus
- Disabled
- Loading: inline loading (CMP-016) replaces the label and the button cannot be pressed again

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes (FND-004). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Primary container, hover, active | `button-primary`, `button-primary-hover`, `button-primary-active` |
| Secondary container, hover, active | `button-secondary`, `button-secondary-hover`, `button-secondary-active` |
| Tertiary border and text, hover, active | `button-tertiary`, `button-tertiary-hover`, `button-tertiary-active` |
| Danger container, danger secondary, hover, active | `button-danger-primary`, `button-danger-secondary`, `button-danger-hover`, `button-danger-active` |
| Disabled container | `button-disabled` |
| Separator in a button set | `button-separator` |
| Label and icon | `text-on-color`, `icon-on-color`; `link-primary` for ghost |
| Focus | `focus`, `focus-inset` |
| Corner radius | `radius-none` (FND-004) |
| Label type | `body-compact-01` |

The `button-*` tokens are component tokens (FND-001) in `tokens/components/button.json`. Only this component uses them.

## Accessibility

- Built on the native `button` element.
- An icon-only button has an accessible name and shows it as a tooltip on hover and focus.
- A disabled button keeps its label and is announced as disabled.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Runs the action |
| Tab | Moves focus to the next control |

## Content

- The label names the action and its object: "Create contract", not "Submit" or "OK" (DOC-004).
- Labels use sentence case and no end punctuation.
- A button set has at most one primary button.

## Related rules

- Commit actions and their labels follow PAT-002.
- Keyboard shortcuts for button actions follow PAT-005.
