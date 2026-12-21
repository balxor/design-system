---
id: CMP-034
title: Structured list
version: 1.3.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.0.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CMP-017, CMP-033, CON-002, DOC-004, FND-003, GOV-004, QA-002, REL-001]
---

# Structured list

## Purpose

A structured list shows a small set of items with a few attributes each, or the properties of one object as label and value pairs, such as the details of a deployment. It is read, not sorted or filtered; a collection that needs sorting or filtering uses a data table ([CMP-017]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-046]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Optional header row
2. Rows
3. Cells: label and value, or one cell per attribute
4. Selection radio button, for the selectable variant

## Variants

| Variant | Use |
|---|---|
| Key and value | Properties of one object, one per row: "Region", "eu-west-1". |
| Multi column | A few items with the same few attributes. |
| Selectable | The user picks one item from the list, as in a radio group. |

## States

- Default
- Hover, for selectable rows
- Selected
- Focus
- Disabled row

## Sizes

One size. Row height follows the content, with `spacing-05` padding ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Header and label text | `text-primary`, `text-secondary` |
| Value text | `text-primary` |
| Row divider | `border-subtle-01` |
| Hover and selected row | `layer-hover-01`, `layer-selected-01` |
| Selection mark | `icon-primary` |
| Focus | `focus` |
| Type | `heading-compact-01`, `body-compact-01`, `code-01` |

## Accessibility

- Key and value lists use a description list (`dl`). Multi column lists use a table with column headers.
- The selectable variant is a radio group: one tab stop, and arrow keys move between rows.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves into and out of a selectable list |
| Arrow Up, Arrow Down | Moves between rows in a selectable list |
| Space | Selects the focused row |

## Content

- Labels are nouns without colons. Empty values show "None" or "Not set", never a blank cell.

## Related rules

- Identifiers the user copies, such as IDs, use `code-01` and may include a copy button ([CMP-033]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-017]: CMP-017-data-table.md
[CMP-033]: CMP-033-code-snippet.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-046]: ../01-governance/GOV-004-decision-log.md#dec-046-six-supporting-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
