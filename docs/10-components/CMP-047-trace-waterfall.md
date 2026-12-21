---
id: CMP-047
title: Trace waterfall
version: 1.2.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-008@1.7.0, QA-001@1.7.0]
related: [CMP-035, CMP-044, CMP-046, CMP-048, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, FND-007, GOV-004, QA-002, REL-001]
---

# Trace waterfall

## Purpose

A trace waterfall shows the spans of one distributed trace: which service did what, in which order, and for how long. The user finds the span that made a request slow or failed. Spans form a tree, from the first request to the calls it made, and each span is a bar on a shared time axis.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Service health pilot ([DEC-053]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Summary: number of spans and services, total duration, number of errors
2. Header with the time axis
3. Rows: expand control, service color, service name, operation name, error icon
4. Bar on the time axis
5. Duration

## Variants

| Variant | Use |
|---|---|
| Default | The only variant. The product shows the details of the selected span next to the waterfall, such as in a widget ([CMP-044]) or a side panel. |

## States

- Default
- Span expanded or collapsed
- Span focused and span selected
- Error span: an error icon next to the name and an outline around the bar

## Sizes

One size. The waterfall takes the width of its container and scrolls sideways below its minimum width.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Service colors, in order | `data-viz-categorical-01`, `data-viz-categorical-02`, `data-viz-categorical-03`, `data-viz-categorical-04`, `data-viz-categorical-05`, `data-viz-categorical-06`, `data-viz-categorical-07`, `data-viz-categorical-08` |
| Surface and header | `layer-01`, `layer-accent-01`, `border-strong-01`, `border-subtle-01` |
| Row hover and selected | `layer-hover-01`, `layer-selected-01` |
| Text | `text-primary`, `text-secondary` |
| Error | `support-error` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `heading-compact-01`, `label-01`, `code-01`, `body-compact-01`, `helper-text-01` |

## Accessibility

- The waterfall is a tree grid. Each row has its level and, when it has children, its expanded state. The summary is its description.
- Each row reads as the service, the operation, the start time and the duration; an error span also says "Error".
- Color only links a bar to its service; the service name is written in every row ([QA-001]).

Keyboard:

| Key | Action |
|---|---|
| Up, Down | Move one span |
| Right | Expands a span, or moves to its first child |
| Left | Collapses a span, or moves to its parent |
| Home, End | Move to the first or last span |
| Enter, Space | Selects the span |

## Content

- Durations use ms below one second and s above, with tabular figures ([FND-005]).
- A service keeps the same color in the waterfall and in other charts on the page; the product passes the service order.

## Related rules

- Expand and collapse follow the tree view ([CMP-035]). The service map ([CMP-048]) shows the same services as a graph.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-035]: CMP-035-tree-view.md
[CMP-044]: CMP-044-widget.md
[CMP-048]: CMP-048-service-map.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-053]: ../01-governance/GOV-004-decision-log.md#dec-053-trace-waterfall-and-service-map
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
