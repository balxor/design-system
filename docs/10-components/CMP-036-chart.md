---
id: CMP-036
title: Chart
version: 1.6.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.41.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, FND-008@1.6.2, QA-001@1.6.1]
related: [CMP-002, CMP-016, CMP-017, CMP-019, CMP-038, CMP-039, CMP-040, CMP-041, CMP-042, CMP-044, CON-002, CON-004, DOC-004, FND-003, GOV-004, PAT-001, QA-002, REL-001]
---

# Chart

## Purpose

A chart shows how values compare across categories or change over time. It applies the data visualization rules in [FND-008]: the title states the insight, color comes from the data visualization tokens, every chart has a text summary and a table view, and the chart works with the keyboard. Dashboards place charts in tiles ([CMP-019], [PAT-001]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-042]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The combination, scatter and box plot variants and the range band were added with [DEC-068]; the scatter plot and the box plot are exported as `preview_ScatterPlot` and `preview_BoxPlot`. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title, stating the insight
2. Subtitle with unit, time range and source
3. "View as table" button ([CMP-002])
4. Value axis title
5. Plot: grid lines, zero line, tick labels, marks
6. Tooltip, shown on hover and on keyboard focus
7. Legend, for more than one series

## Variants

| Variant | Use |
|---|---|
| Line | A value over time. Each series has its own color and its own line style, so series differ without color. Missing values are gaps. |
| Step | A value that changes at points in time, such as a configuration or a count of active sessions. |
| Area | A value over time when the volume under the line matters, such as traffic. |
| Stacked area | Parts of a total over time, such as traffic by protocol. The tooltip gives the total. |
| Bar | Values across categories, starting at zero. Several series are grouped side by side. |
| Stacked bar | Parts of a total across categories. The tooltip gives the total. |
| Histogram | How values are distributed, such as requests by response time. One series; bars touch. |
| Combination | Bars with one or more lines, such as new alerts as bars and closed alerts as a line. Every series has the same unit and uses the same axis ([FND-008]). |
| Scatter plot | How two measures relate, with one point for each object, such as memory use and response time per host. Each series has its own color and its own shape. |
| Box plot | How values are spread in each category: the median, the quartiles, the lowest and highest values, and outliers as separate circles. |

The line and step variants can add a range band: a shaded area between a low and a high value, such as the 50th to the 95th percentile around a median. The legend, the tooltip and the table name the band and its values.

Every variant except the scatter plot and the box plot can add:

- Thresholds: labeled dashed lines for a limit, such as an SLO, in the error or warning alert color.
- Events: labeled vertical markers on the time axis, such as a deploy or an incident. The tooltip names the event.
- A shared active point: charts on one dashboard highlight the same category, so the reader compares them at one moment ([FND-008]).
- A hidden title: in a widget ([CMP-044]) the widget shows the title, and the chart keeps it as its accessible name.
- Zoom: the user selects a span by dragging or with the keyboard, and the product narrows the time range to it ([CMP-038]).

The sparkline ([CMP-039]), meter ([CMP-040]), donut chart ([CMP-041]) and heatmap ([CMP-042]) are separate components.

## States

- Default
- Span selected for zoom: the selected categories are highlighted
- Hover and keyboard focus on a category: the band is highlighted and the tooltip lists every series
- Hover and keyboard focus on a point of a scatter plot: the point grows and gets an outline, and the tooltip gives its name and both values
- Legend item hover and focus: the other series fade to 30%
- Legend item selected: only that series is shown; selecting it again shows all series
- Table view
- Loading: skeleton in place of the plot ([CMP-016])

## Sizes

One size. The chart takes the width of its container and redraws when the width changes. The plot height is set by the product, 240px by default.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Series colors, in order | `data-viz-categorical-01`, `data-viz-categorical-02`, `data-viz-categorical-03`, `data-viz-categorical-04` |
| Title and subtitle | `text-primary`, `text-secondary` |
| Axis title and tick labels | `text-secondary` |
| Zero line and grid lines | `border-strong-01`, `border-subtle-01` |
| Hovered band | `layer-hover-01` |
| Zoom selection | `highlight` |
| Median of a box plot, outline of the active point | `text-primary` |
| Edge of a line that crosses bars | `background` |
| Thresholds | `data-viz-alert-01`, `data-viz-alert-02` |
| Event markers | `border-strong-01`, `text-primary` |
| Tooltip | `background-inverse`, `text-inverse` |
| Selected legend item | `layer-selected-01` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `heading-compact-01`, `helper-text-01`, `label-01`, `body-compact-01` |

## Accessibility

- The plot is an image with the title as its name and the summary as its description.
- The plot takes focus. The arrow keys move between categories; the values of the focused category are shown in the tooltip and announced. In a scatter plot the arrow keys move between the points from left to right.
- "View as table" shows the same data in a data table ([CMP-017]).
- Legend items are toggle buttons with `aria-pressed`.

Keyboard:

| Key | Action |
|---|---|
| Arrow Left, Arrow Right | Moves to the previous or next category, or point |
| Home, End | Moves to the first or last category, or point |
| Shift with Arrow Left or Arrow Right | Extends the span selected for zoom, when the product offers zoom |
| Enter | Zooms to the selected span |
| Escape | Hides the tooltip and clears the selection |
| Tab | Moves to the table button, the plot and the legend items |

## Content

- The title states what the reader should see: "Critical alerts peaked at 08:00", not "Alerts".
- The summary is one or two sentences with the main values, written for someone who cannot see the chart ([DOC-004]).

## Related rules

- Chart types, axes, legends, color and dashboards follow [FND-008].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-002]: CMP-002-button.md
[CMP-016]: CMP-016-loading.md
[CMP-017]: CMP-017-data-table.md
[CMP-019]: CMP-019-tile.md
[CMP-038]: CMP-038-time-range-picker.md
[CMP-039]: CMP-039-sparkline.md
[CMP-040]: CMP-040-meter.md
[CMP-041]: CMP-041-donut-chart.md
[CMP-042]: CMP-042-heatmap.md
[CMP-044]: CMP-044-widget.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
