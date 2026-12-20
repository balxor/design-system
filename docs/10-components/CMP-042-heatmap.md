---
id: CMP-042
title: Heatmap
version: 1.3.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CMP-017@1.13.1, CON-003@1.10.4, FND-008@1.6.2, QA-001@1.6.1]
related: [CMP-019, CMP-036, CMP-044, CON-002, CON-004, DOC-004, FND-003, GOV-004, QA-002, REL-001]
---

# Heatmap

## Purpose

A heatmap shows when or where a value is high across two dimensions, such as failed logins by day and hour, or latency by service and region ([FND-008]). Each cell takes a step of the sequential color scale.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title, stating the insight
2. "View as table" button
3. Row labels and column labels
4. Cells in ten color steps
5. Tooltip for the focused cell
6. Legend with the lowest value, the ten steps and the highest value

## Variants

| Variant | Use |
|---|---|
| Default | The title is shown. |
| Title hidden | In a widget ([CMP-044]), which shows the title. The title still names the heatmap for assistive technology. |

## States

- Default
- Hover and keyboard focus on a cell: the cell is outlined and its value is shown and announced
- No data: a hatched cell
- Table view

## Sizes

One size. The heatmap takes the width of its container; cells share the width equally.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Cells, low to high | `data-viz-sequential-01`, `data-viz-sequential-02`, `data-viz-sequential-03`, `data-viz-sequential-04`, `data-viz-sequential-05`, `data-viz-sequential-06`, `data-viz-sequential-07`, `data-viz-sequential-08`, `data-viz-sequential-09`, `data-viz-sequential-10` |
| No data | `layer-accent-01` |
| Focused cell | `border-inverse` |
| Labels | `text-secondary` |
| Tooltip | `background-inverse`, `text-inverse` |
| Focus | `focus` |
| Type | `heading-compact-01`, `label-01`, `body-compact-01` |

## Accessibility

- Below the `lg` breakpoint a wide heatmap scrolls inside its own frame, so the page does not scroll sideways.
- The grid is an image with the title as its name and the summary as its description. It takes focus; the arrow keys move between cells in both directions, and each cell is announced with its row, column and value.
- "View as table" shows the values in a data table ([CMP-017]), so color is not the only way to read them.

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Move one cell in that direction |
| Home, End | Move to the first or last cell of the row |
| Escape | Clears the focused cell |

## Content

- The title names the peak: "Failed logins peak during Monday working hours".
- Column labels are thinned to about twelve when there are many columns; the tooltip and the table give every label.

## Related rules

- Sequential color follows [FND-008]: step 01 is the lowest value in every theme.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-017]: CMP-017-data-table.md
[CMP-044]: CMP-044-widget.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
