---
id: CMP-070
title: Treemap
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.6.1]
related: [CMP-017, CMP-036, CON-002, CON-004, DOC-004, FND-002, FND-003, FND-004, FND-005, FND-008, GOV-004, QA-002, REL-001]
---

# Treemap

## Purpose

A treemap shows how many parts, in one or two levels, make up a whole, such as the storage that each log source takes. The area of a part shows its value. Up to about seven parts are easier to compare in a bar chart ([CMP-036]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-076]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-075]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title and "View as table"
2. Name and unit of the value
3. Area for each part, with its name and value where they fit
4. Name and total of each group, with two levels
5. Tooltip

## Variants

| Variant | Use |
|---|---|
| One level | Default. The parts of one whole, all in one color. |
| Two levels | Groups with their parts. Each group has its own area, name and color. |

## States

- Default
- Part active, by pointer or keyboard
- Loading
- Table view

## Sizes

The treemap takes the width of its container. Its height is 320px unless the product sets another one.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Part | `data-viz-categorical-01` and following, 28 percent over `background` |
| Edge of a part | The same color at full strength |
| Names and values | `text-primary` |
| Total of a group | `text-secondary` |
| Active part | `icon-primary` |
| Tooltip | `background-inverse`, `text-inverse` |
| Focus | `focus` |
| Type | `heading-compact-01`, `label-01` |

## Accessibility

- The treemap has a title, a summary in one sentence and a table with every part, its value and its share ([FND-008]).
- The treemap is one stop in the tab order. The arrow keys move through the parts, the largest first in each group, and each one is announced with its value and share ([QA-001]).
- Groups have a name as well as a color. The text reaches 4.5:1 on every part in every theme.

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Moves through the parts |
| Home, End | Moves to the first or last part |
| Enter, Space | Opens the details of the part, when the product offers them |
| Esc | Clears the active part |

## Content

- The title says what stands out: "Firewall logs take the most storage".
- Names are short. A name that does not fit ends in an ellipsis, and the tooltip and the table show it in full.

## Related rules

- The values are amounts that add up, such as bytes or minutes. Percentages of different totals and averages do not add up and cannot be shown.
- Parts with a value of zero or less are left out of the areas and stay in the table.
- More than about 50 parts are too small to read. The product joins the smallest ones into "Other".
- Color names the group. It never shows a second measure or a status.
- Changes over time are not shown. They need a line or an area chart.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-036]: CMP-036-chart.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-075]: ../01-governance/GOV-004-decision-log.md#dec-075-split-button-edit-in-place-treemap-and-event-calendar
[DEC-076]: ../01-governance/GOV-004-decision-log.md#dec-076-split-button-edit-in-place-treemap-and-event-calendar-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
