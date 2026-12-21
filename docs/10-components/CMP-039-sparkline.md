---
id: CMP-039
title: Sparkline
version: 1.3.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-008@1.8.0, QA-001@1.8.0]
related: [CMP-017, CMP-019, CMP-036, CON-002, CON-004, DOC-004, FND-003, GOV-004, QA-002, REL-001]
---

# Sparkline

## Purpose

A sparkline shows the trend of one value in a small space, such as a table cell, a list row or a tile, without axes ([FND-008]). The latest value is shown as text next to it. A trend that the reader needs to read in detail uses a chart ([CMP-036]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Line
2. Optional area under the line
3. Dot on the latest value
4. Latest value as text

## Variants

| Variant | Use |
|---|---|
| Line | The default. |
| Area | When the volume matters, such as traffic. |

## States

- Default
- Missing values: a gap in the line, never interpolated ([FND-008]). In the area variant each part of the line is filled down to the axis on its own, so the fill also stops at the gap. A single value between two gaps is drawn as a dot.

## Sizes

One size by default: 96 by 24 pixels. The product may set another width and height to fit its row.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Line, area and dot | `data-viz-categorical-01` |
| Latest value | `text-primary` |
| Type | `body-compact-01` |

## Accessibility

- The sparkline is an image whose accessible name states the measure, the period and the trend: "Requests per minute, last hour, rising from 120 to 180".
- The latest value text is hidden from assistive technology when the name already gives it, so it is not read twice.
- It takes no focus and has no tooltip; the values the reader needs are in the row or the linked page.

## Content

- The name gives the direction and the first and last values in words.

## Related rules

- Sparklines in one table share the same height and the same period.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-036]: CMP-036-chart.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
