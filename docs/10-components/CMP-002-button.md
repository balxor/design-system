---
id: CMP-002
title: Button
version: 1.8.8
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.2.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CMP-003, CMP-016, CMP-068, CON-002, DOC-004, ENG-002, FND-001, FND-003, GOV-004, PAT-002, PAT-005, QA-002, QA-003, REL-001]
---

# Button

## Purpose

A button starts an action: it submits, saves, opens a dialog or runs a command. A control that moves the user to another page is a link ([CMP-003]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Container
2. Label
3. Icon (optional), after the label or alone in an icon button

## Variants

| Variant | Use |
|---|---|
| Primary | The one primary action of a screen or dialog ([QA-003] [DQ-26]). |
| Secondary | Actions next to the primary action, such as Cancel. |
| Tertiary | Further actions in a group, with less emphasis than secondary. |
| Ghost | Actions inside toolbars, tables and dense areas. |
| Danger | An action that deletes data or cannot be undone. The label names the action, such as "Delete contract". |
| Split | A main action joined to a menu with its variants. See the split button ([CMP-068]). |
| Icon only | A ghost or secondary button with an icon. A tooltip gives its name. |

## States

- Enabled
- Hover
- Active (pressed)
- Focus
- Disabled
- Loading: inline loading ([CMP-016]) replaces the label and the button cannot be pressed again

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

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
| Corner radius | `radius-none` ([FND-004]) |
| Label type | `body-compact-01` |

The `button-*` tokens are component tokens ([FND-001]) in `tokens/components/button.json`. Only this component uses them.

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

- The label names the action and its object: "Create contract", not "Submit" or "OK" ([DOC-004]).
- Labels use sentence case and no end punctuation.
- A button set has at most one primary button.

## Related rules

- Commit actions and their labels follow [PAT-002].
- Keyboard shortcuts for button actions follow [PAT-005].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-003]: CMP-003-link.md
[CMP-016]: CMP-016-loading.md
[CMP-068]: CMP-068-split-button.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DQ-26]: ../04-quality/QA-003-design-quality-rules.md#dq-26
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
