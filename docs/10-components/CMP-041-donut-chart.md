---
id: CMP-041
title: Donut chart
version: 1.3.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-16
depends_on: [CMP-001@2.32.0, CMP-017@1.12.0, CON-003@1.10.0, FND-008@1.4.0, QA-001@1.6.0]
related: [CMP-019, CMP-036, CMP-044, CON-002, CON-004, DOC-004, FND-003, GOV-004, QA-002, REL-001]
---

# Donut chart

## Purpose

A donut chart shows the share each part has of a whole, with the total in the center. It is used for five parts or fewer (FND-008). More parts, or parts over time, use a stacked bar chart (CMP-036).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-059. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037) or the Service health pilot (DEC-053). The inventory in CMP-001 tracks the status.

## Anatomy

1. Title, stating the insight
2. "View as table" button
3. Ring with one arc per part, in categorical order
4. Total and its label in the center; the focused part replaces them
5. Legend with the name, value and share of each part

## Variants

| Variant | Use |
|---|---|
| Default | The title is shown. |
| Title hidden | In a widget (CMP-044), which shows the title. The title still names the chart for assistive technology. |

## States

- Default
- Hover and keyboard focus on a part: the other parts fade to 30% and the center shows the part
- Table view

## Sizes

One size by default: 160 pixels. The product may set another size.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Arcs, in order | `data-viz-categorical-01`, `data-viz-categorical-02`, `data-viz-categorical-03`, `data-viz-categorical-04`, `data-viz-categorical-05` |
| Ring track | `layer-accent-01` |
| Total and legend | `text-primary`, `text-secondary` |
| Focus | `focus` |
| Type | `heading-04`, `heading-compact-01`, `label-01`, `body-compact-01` |

## Accessibility

- The ring is an image with the title as its name and the summary as its description. It takes focus; the arrow keys move between parts, and each part is announced with its value and share.
- The legend lists every value as text, so color is not the only way to tell parts apart.
- "View as table" shows the data in a data table (CMP-017).

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Move to the previous or next part |
| Home, End | Move to the first or last part |
| Escape | Clears the focused part |

## Content

- Small parts are grouped as Other, so the chart has five parts or fewer.

## Related rules

- Color, legends and dashboards follow FND-008.
