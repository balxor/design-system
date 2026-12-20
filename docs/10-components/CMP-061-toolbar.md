---
id: CMP-061
title: Toolbar
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.41.0, CON-003@1.10.4, QA-001@1.6.1]
related: [CMP-002, CMP-017, CMP-023, CMP-052, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-008, QA-002, REL-001]
---

# Toolbar

## Purpose

A toolbar holds the actions for one area of a page, such as a list of rules or an editor. Actions that do not fit move into a menu, so every action stays available on a narrow page. A table has its own toolbar ([CMP-017]), and the actions for a whole page stand in the page header ([CMP-052]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Action: a ghost button with a label and an icon
2. Divider between groups
3. Button that opens the menu with the remaining actions

## Variants

| Variant | Use |
|---|---|
| With labels | Default. The label and an icon. |
| Icons only | For tools that users know and use often. The label is shown as a tooltip. |
| On and off | An item with a pressed state, such as "Muted rules only". In the menu it has a check mark. |

## States

- Item enabled, hover, focus and active
- Item on
- Item disabled
- Menu open

## Sizes

sm, md and lg, with the control heights of [FND-004]. The toolbar takes the width of its container and stays on one line.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Item label | `link-primary` |
| Item label when the item is on | `text-primary` |
| Item hover | `layer-hover-01` |
| Item on | `layer-selected-01`, `border-interactive` |
| Disabled item | `text-disabled` |
| Divider | `border-subtle-01` |
| Focus | `focus` |
| Type | `body-compact-01` |

## Accessibility

- Follows the WAI-ARIA toolbar pattern: the toolbar has a name and is one stop in the tab order ([QA-001]).
- An item that is on has `aria-pressed`. A line under it shows the state as well as the color.
- The menu button is named "More actions" and is the last stop of the arrow keys. The menu works as any menu ([CMP-023]).

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves to the item that had focus last, then out of the toolbar |
| Left, Right | Moves to the previous or next item, and from the end to the start. Disabled items are skipped. |
| Home, End | Moves to the first or last item |
| Enter, Space | Runs the action, or opens the menu |

## Content

- A label is a verb, or a verb and a noun: "Export", "New rule".
- An item that is on or off has a label that does not change: "Muted rules only".

## Related rules

- Items are in the order of use. The last ones move into the menu first.
- An action that deletes is last, after a divider, and asks for confirmation ([PAT-008]).
- A toolbar with fewer than three actions is a row of buttons instead.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-017]: CMP-017-data-table.md
[CMP-023]: CMP-023-menu.md
[CMP-052]: CMP-052-page-header.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-008]: ../09-patterns/PAT-008-dialogs.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
