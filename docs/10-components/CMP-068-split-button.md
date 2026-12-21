---
id: CMP-068
title: Split button
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-002, CMP-023, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-008, QA-002, REL-001]
---

# Split button

## Purpose

A split button joins the most used action to a menu with variants of that action, such as "Save rule" with "Save as a copy". Actions that have nothing to do with each other use a menu button ([CMP-023]), and one action alone uses a button ([CMP-002]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-076]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-075]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Main button: the label and an optional icon
2. Line between the two buttons
3. Menu button with a chevron
4. Menu with the variants

## Variants

| Variant | Use |
|---|---|
| Primary | Default. Counts as the one primary action of the page ([CMP-002]). |
| Secondary | Next to a primary action, or for an action in a section. |
| Tertiary | Less emphasis, such as "Export" with a choice of formats. |

## States

- Enabled, hover, focus and active, for each button
- Menu open
- One variant disabled in the menu
- Disabled: both buttons
- Loading: the main button shows the progress and the menu button is disabled

## Sizes

sm, md and lg, with the control heights of [FND-004]. The menu button is as wide as it is high. The menu opens under the split button and stays inside the window.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Primary | `button-primary`, `button-primary-hover`, `button-primary-active` |
| Secondary | `button-secondary`, `button-secondary-hover`, `button-secondary-active` |
| Tertiary | `button-tertiary`, `button-tertiary-hover`, `text-inverse` |
| Label and chevron | `text-on-color` |
| Disabled | `button-disabled`, `text-on-color-disabled` |
| Menu | `layer-01`, `layer-hover-01`, `shadow-01` |
| Focus | `focus` |
| Type | `body-compact-01` |

## Accessibility

- The two parts are two buttons, each with its own stop in the tab order and its own focus outline ([QA-001]).
- The menu button is named "More options for" and the label of the main button, for example "More options for Save rule".
- The menu follows the WAI-ARIA menu button pattern, as in [CMP-023]. After a choice or Esc, focus returns to the menu button.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves from the main button to the menu button, then out |
| Enter, Space | Runs the main action, or opens the menu |
| Down, Up on the menu button | Opens the menu at the first or the last variant |
| Esc | Closes the menu |

## Content

- The label is a verb and a noun: "Save rule".
- The variants start with the same verb where possible: "Save and turn on", "Save as a copy".

## Related rules

- The main button always runs the same action. It does not change to the variant that was chosen last, so its result stays predictable.
- The main action is not repeated in the menu.
- An action that deletes is not a variant. It stands elsewhere and asks for confirmation ([PAT-008]).
- Two to six variants. More than six need a dialog or a page.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-002]: CMP-002-button.md
[CMP-023]: CMP-023-menu.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-075]: ../01-governance/GOV-004-decision-log.md#dec-075-split-button-edit-in-place-treemap-and-event-calendar
[DEC-076]: ../01-governance/GOV-004-decision-log.md#dec-076-split-button-edit-in-place-treemap-and-event-calendar-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-008]: ../09-patterns/PAT-008-dialogs.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
