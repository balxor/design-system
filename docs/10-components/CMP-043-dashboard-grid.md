---
id: CMP-043
title: Dashboard grid
version: 1.2.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CMP-023@1.7.0, CON-003@1.10.1, FND-004@1.13.0, PAT-001@1.4.0, QA-001@1.6.0]
related: [CMP-019, CMP-044, CON-002, CON-004, DOC-004, FND-003, FND-007, FND-008, GOV-004, PAT-002, QA-002, REL-001]
---

# Dashboard grid

## Purpose

The dashboard grid places widgets (CMP-044) on a dashboard page (PAT-001) and lets the user change their order and width. A dashboard shows only the measures its users act on, with the most important widget first (FND-008).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-059. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037) or the Service health pilot (DEC-053). The inventory in CMP-001 tracks the status.

## Anatomy

1. Grid of widgets, as a list
2. In editing: an edit bar on each widget with the move handle, the widget name and the layout menu (CMP-023)

## Variants

| Variant | Use |
|---|---|
| View | The default. Widgets show their content only. |
| Editing | The user moves, resizes and removes widgets. The product offers editing through an "Edit layout" button and saves the layout as a view (PAT-002). |

## Layout

| Screen width | Columns | Widget widths |
|---|---|---|
| From 66rem | 12 | 3, 4, 6, 8 or 12 columns, as set |
| 42rem to 66rem | 8 | Widths 3 and 4 take half; 6, 8 and 12 take the full width |
| Below 42rem | 4 | Every widget takes the full width |

Widgets are one, two or three rows high; a row is at least 10rem. The grid fills gaps with later widgets when they fit, so the order the user sets is the reading order on small screens.

## States

- View
- Editing
- Widget picked up: dashed outline, until it is dropped or the move is canceled

## Sizes

One size. The grid takes the width of its container.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Gap between widgets | `spacing-05` |
| Minimum row height | `spacing-13` |
| Edit bar | `layer-accent-01`, `text-primary` |
| Move handle | `icon-primary`, `layer-hover-01`, `layer-selected-01` |
| Picked up widget and focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `label-01` |

## Accessibility

- The grid is a list named by the product, such as "Analytics widgets". Each widget is a list item.
- Moving works without a pointer: Space or Enter on the move handle picks the widget up, the arrow keys move it, Space drops it, and Escape returns it to where it was. Each step is announced with the new position.
- The layout menu offers the same moves, plus "Make wider", "Make narrower" and "Remove widget", for users who do not drag.
- Focus stays on the move handle of the widget that moved.

Keyboard:

| Key | Action |
|---|---|
| Space, Enter on a move handle | Picks up or drops the widget |
| Arrow keys | Move the picked up widget one position |
| Escape | Cancels the move |

## Content

- Widget titles in the edit bar are the short names the user knows, such as "Alert trend".

## Related rules

- The order and the number of widgets follow FND-008 Dashboards. The move handle uses the `GripVertical` icon (FND-007).
