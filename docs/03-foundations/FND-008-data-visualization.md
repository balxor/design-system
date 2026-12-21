---
id: FND-008
title: Data visualization
version: 1.7.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [FND-001@1.5.2, FND-002@2.0.0, FND-003@1.7.0, FND-005@1.6.2, QA-001@1.7.0, QA-003@2.2.0]
related: [CMP-017, CMP-019, CMP-022, CMP-036, CMP-039, CMP-040, CMP-041, CMP-042, CMP-043, CMP-044, CMP-062, CMP-063, CMP-070, ENG-002, FND-006, FND-007, GOV-003, GOV-004, PAT-001, PAT-004]
---

# Data visualization

## Scope

This foundation applies to every chart in a DTrust product: charts on dashboards, charts inside tiles and side panels, and small charts in tables. It covers when to use a chart, which chart to use, its parts, its colors and its accessibility. Dashboard layouts are page templates ([PAT-001]).

## When to use a chart

A chart answers one question that the user has, and its title states the answer ([QA-003] [DQ-28]). When the user needs exact values, compares many attributes or acts on single records, a data table is the better choice ([CMP-017]). A single key figure is shown as a number in a tile, not as a chart ([CMP-019]).

## Chart types

| Question | Chart |
|---|---|
| How do values compare across categories? | Bar chart. Horizontal bars when category labels are long or there are more than about seven categories. |
| How does a value change over time? | Line chart. Area chart when the volume under the line matters. Step chart for values that change at points in time, such as a configuration. |
| What share does each part have of a whole? | Stacked bar chart. A donut chart only for five parts or fewer, with the total in the center. |
| Which of many parts take the most of a whole, in one or two levels? | Treemap ([CMP-070]) |
| How are values distributed? | Histogram or box plot ([CMP-036]). |
| When is a value high across two dimensions, such as hour and day? | Heatmap, with sequential color and a legend of the color steps. |
| How do two measures relate? | Scatter plot ([CMP-036]). Bubble chart when a third measure sets the size. |
| Where do values or problems occur? | Geographic map ([CMP-062]), when the place helps the reader to decide. Otherwise a bar chart by place. |
| How does an amount divide between sources and destinations? | Sankey chart ([CMP-063]) |
| How far is a value from its target or limit? | Meter or bullet chart. |
| What is the trend in a small space, such as a table cell or a tile? | Sparkline, without axes, with the latest value as text next to it. |

Charts do not use 3D effects, decorative gradients or a second vertical axis. Two measures with different units are two charts placed one above the other, with the same horizontal axis.

## Anatomy

| Part | Rule | Tokens |
|---|---|---|
| Title | States the insight or the question, not only the data set, for example "Failed deployments doubled in week 49". | `heading-compact-01`, `text-primary` |
| Subtitle | Unit, time range and data source, when the title does not give them. | `helper-text-01`, `text-secondary` |
| Axis title | Names the measure and its unit, such as "Response time (ms)". | `label-01`, `text-secondary` |
| Tick labels | | `label-01`, `text-secondary` |
| Axis line and zero line | | `border-strong-01` |
| Grid lines | Horizontal only for bar and line charts, unless the reader needs to read values on both axes. | `border-subtle-01` |
| Legend | See Legends below. | `label-01`, `text-primary` |
| Tooltip | Repeats the values of the data point on both axes and the series name. | `background-inverse`, `text-inverse` ([CMP-022]) |
| Plot area | No fill. The chart sits on the background or layer of its container. | None |

Numbers in charts and tooltips use tabular figures, so digits line up, and the type tokens of [FND-005].

## Axes and labels

- The numerical axis of bar, area and stacked charts starts at zero. Line charts and scatter plots may start at another value when the trend matters more than the size of the change; the axis then shows its first value clearly.
- Tick increments are even. A missing period is shown as a gap in the line, with the start and end of the gap labeled, and is never filled by interpolation.
- An axis break is shown with a break mark on the axis, never by silently skipping values.
- Time axes use the user's locale for dates and times. When the data crosses into a new day, month or year, that tick label is set in the semibold weight so the reader sees the change of period.
- Labels are not rotated. When horizontal labels do not fit, the chart uses horizontal bars or shows fewer ticks.

## Legends

- A chart with one series has no legend; the title or the axis title names the series.
- Direct labels at the end of lines or next to bars are preferred to a legend when there is space for them.
- The legend sits below the chart by default and above it on dashboards, where height is limited. It is never taller than 30% of the chart; longer legends scroll.
- Hovering a legend item lowers the opacity of the other series to 30%. Selecting a legend item shows only that series, and selecting it again shows all series. These interactions are also available by keyboard.

## Color

Each chart uses one way of applying color, chosen by the question it answers. The tokens are defined in every theme ([FND-002], [FND-003]).

| Use | Tokens | Rule |
|---|---|---|
| Single color | `data-viz-categorical-01` | The default. Position, length and shape carry the information. |
| Highlight | One categorical token for the data that needs attention, `border-strong-01` for the rest | At most three highlight colors in one chart. |
| Categorical | `data-viz-categorical-01` to `data-viz-categorical-14`, in this order | For categories with no order. The order puts different colors next to each other. The first series are purple, teal and gold, so a chart with few series carries the brand colors. Use the fewest categories the data allows and group small ones as Other. A series keeps the same color in every chart of a dashboard. |
| Sequential | `data-viz-sequential-01` to `data-viz-sequential-10` | For amounts. `01` is the smallest value in every theme: light blue in light themes, dark blue in dark themes, so larger values always have more contrast with the background. |
| Diverging | `data-viz-diverging-01` to `data-viz-diverging-16` | For values above and below a central value, such as change against last period. Purple below, teal above, the same in every theme. |
| Alert | `data-viz-alert-01` to `data-viz-alert-04` | For status only: error or danger, serious warning, warning, normal. |

Status color rules:

- Status color goes only on the states with the highest priority; other states use neutral or categorical colors.
- Status color is not placed on top of categorical or sequential color in the same mark.
- Red and green are never the only difference between two states. A label, an icon ([FND-007]) or a pattern comes with them ([QA-001]).
- Strong color is not used in both the foreground and the background of a chart.

Every categorical color reaches 3:1 against `background` and `layer-01` in every theme. Light and dark themes use different grades of the same hues: | Token | Light themes | Dark themes |
|---|---|---|
| `data-viz-categorical-01` | purple-70 | purple-40 |
| `data-viz-categorical-02` | teal-60 | teal-40 |
| `data-viz-categorical-03` | gold-70 | gold-50 |
| `data-viz-categorical-04` | magenta-60 | magenta-40 |
| `data-viz-categorical-05` | cyan-50 | cyan-40 |
| `data-viz-categorical-06` | orange-70 | orange-40 |
| `data-viz-categorical-07` | green-60 | green-30 |
| `data-viz-categorical-08` | neutral-80 | neutral-40 |
| `data-viz-categorical-09` | blue-80 | blue-30 |
| `data-viz-categorical-10` | red-90 | red-10 |
| `data-viz-categorical-11` | teal-50 | teal-30 |
| `data-viz-categorical-12` | purple-50 | purple-30 |
| `data-viz-categorical-13` | gold-80 | gold-30 |
| `data-viz-categorical-14` | cyan-90 | cyan-20 |

`data-viz-alert-03`, the yellow, is below 3:1 on light backgrounds, so a yellow mark always has a text label or a dark outline in `border-strong-01`.

## Dashboards

Dashboards use the dashboard landing template ([PAT-001]). Their panels are widgets ([CMP-044]) on the dashboard grid ([CMP-043]), which lets users order and size them.

- A presentation dashboard shows the current state of a few key measures. The most important measure is at the top left and has the most space; the rest follow in order of importance.
- An exploration dashboard lets the user filter, drill down and compare. When the user filters or zooms one chart, related charts on the page update to match.
- A dashboard shows only the measures its users act on. Each additional chart needs a question it answers ([QA-003] [DQ-28]).
- Charts on one dashboard use the same layout, spacing, legend position and units.

## Accessibility

- Every chart has a text alternative: its title, and a one-sentence summary of what the chart shows, available to assistive technology.
- Every chart offers its data as a table, through a "View as table" action next to the chart ([CMP-017]).
- Data points, legend items and toolbar actions are reachable by keyboard, and the tooltip opens on focus as well as on hover.
- Color is never the only way to tell series or states apart ([QA-001]). Series also differ by direct labels, line style, markers or patterns.
- Charts follow the `prefers-reduced-motion` setting: when it is set, they draw without movement ([FND-006]).

## Code

The DTrust chart component ([CMP-036]) applies this guidance and draws with the tokens above ([DEC-038]). It covers line, step, area, stacked area, bar, stacked bar, histogram, combination, scatter plot and box plot ([DEC-048], [DEC-068]). Sparklines, meters, donut charts and heatmaps have their own components ([CMP-039] to [CMP-042]). The geographic map and the Sankey chart are also components of their own ([CMP-062], [CMP-063]). Bubble charts and bullet charts have no component. A product that needs one requests it under [GOV-003] and draws it with the tokens above, in the order given, until the component exists.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-017]: ../10-components/CMP-017-data-table.md
[CMP-019]: ../10-components/CMP-019-tile.md
[CMP-022]: ../10-components/CMP-022-popover.md
[CMP-036]: ../10-components/CMP-036-chart.md
[CMP-039]: ../10-components/CMP-039-sparkline.md
[CMP-042]: ../10-components/CMP-042-heatmap.md
[CMP-043]: ../10-components/CMP-043-dashboard-grid.md
[CMP-044]: ../10-components/CMP-044-widget.md
[CMP-062]: ../10-components/CMP-062-geographic-map.md
[CMP-063]: ../10-components/CMP-063-sankey-chart.md
[CMP-070]: ../10-components/CMP-070-treemap.md
[DEC-038]: ../01-governance/GOV-004-decision-log.md#dec-038-dtrust-chart-component-and-code-for-number-input-date-picker-and-form
[DEC-048]: ../01-governance/GOV-004-decision-log.md#dec-048-more-chart-types-and-chart-features-for-monitoring
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[DQ-28]: ../04-quality/QA-003-design-quality-rules.md#dq-28
[FND-002]: FND-002-color-tokens.md
[FND-003]: FND-003-themes.md
[FND-005]: FND-005-typography.md
[FND-006]: FND-006-motion.md
[FND-007]: FND-007-icons.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
