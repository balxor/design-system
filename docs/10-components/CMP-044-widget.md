---
id: CMP-044
title: Widget
version: 1.2.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CMP-016@1.8.0, CMP-019@1.10.0, CMP-020@1.7.2, CMP-023@1.7.0, CON-003@1.10.1, FND-008@1.4.1, QA-001@1.6.0]
related: [CMP-036, CMP-038, CMP-043, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-007, GOV-004, PAT-004, QA-002, REL-001]
---

# Widget

## Purpose

A widget is one panel of a dashboard (CMP-043). It holds one chart, table or set of figures and gives it a title, actions and the states of live data: loading, error, no data and out of date. A tile (CMP-019) is used for content that is not live data.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-059. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037) or the Service health pilot (DEC-053). The inventory in CMP-001 tracks the status.

## Anatomy

1. Title, stating the insight, and an optional subtitle with unit, time range and source
2. Actions: refresh, expand and a menu of more actions (CMP-023)
3. Body
4. Footer with the time of the last update

## Variants

| Variant | Use |
|---|---|
| Default | Title, body and optional actions. |
| Expandable | Adds an expand action that opens the body in a large dialog (CMP-020), for dense charts and tables. |

A chart in a widget hides its own title (`titleHidden`), so the page has one heading per widget and the chart keeps its name for assistive technology.

## States

| State | Shows |
|---|---|
| Ready | The body. |
| Loading | Skeleton text in place of the body (CMP-016). The widget is marked busy. |
| Error | What failed, and "Try again" when the product can retry. |
| No data | Why there is no data and how to get some, such as "No alerts in this time range." |
| Out of date | The footer says "The data may be out of date." with a warning icon, when the data is older than the refresh interval (CMP-038). |

## Sizes

The width and height come from the dashboard grid (CMP-043).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Background | `layer-01` |
| Title and subtitle | `text-primary`, `text-secondary` |
| Icon buttons | `icon-primary`, `icon-disabled`, `layer-hover-01` |
| Messages | `text-secondary`, `support-error` |
| Footer | `text-helper`, `support-warning` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `heading-compact-01`, `helper-text-01`, `body-compact-01` |

## Accessibility

- The widget is a region named by its title.
- Icon buttons have names that include the widget title, such as "Refresh Alert trend", so they are clear in a list of buttons.
- The error message is announced when it appears.
- The out of date state uses text and an icon, not color only (QA-001).

## Content

- The title states the insight, as for charts (FND-008).
- Error and no data messages follow PAT-004.

## Related rules

- Icons: `RefreshCw` to refresh, `Maximize2` to expand, `CircleX` for errors and `TriangleAlert` for out of date data (FND-007).
