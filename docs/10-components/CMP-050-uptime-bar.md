---
id: CMP-050
title: Uptime bar
version: 1.2.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CON-003@1.10.1, FND-002@1.7.0, FND-008@1.4.1, QA-001@1.6.0]
related: [CMP-019, CMP-022, CMP-040, CMP-044, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, QA-002, REL-001]
---

# Uptime bar

## Purpose

An uptime bar shows the availability of one service, site or device over equal periods, such as each day of the last 30 days, with the uptime over the whole range and the target. Several bars in a widget (CMP-044) compare services. The current state of one service uses a status indicator, and a measure against a limit uses a meter (CMP-040).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-059. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037) or the Service health pilot (DEC-053). The inventory in CMP-001 tracks the status.

## Anatomy

1. Name of the service or device
2. Uptime over the range and the target; "Below target" when the uptime is lower
3. One segment per period, oldest on the left
4. Labels of the first and last period
5. Tooltip with the period, status and detail (CMP-022)
6. Legend, once for a group of bars

## Variants

| Variant | Use |
|---|---|
| Default | Uptime and periods. |
| With target | Adds the target, such as an SLO of 99.9%, and says when the uptime is below it. |

## States

| Period status | Shown as |
|---|---|
| Up | Solid success color, at 70% of the bar height |
| Degraded | Warning stripes |
| Down | Solid error color |
| Maintenance | Information stripes |
| No data | Neutral, at 70% of the bar height |

## Sizes

One size. The bar takes the width of its container; all periods have the same width.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Periods | `support-success`, `support-warning`, `support-error`, `support-info`, `layer-accent-01` |
| Name and uptime | `text-primary`, `text-secondary` |
| Below target | `text-error` |
| Focused period | `border-inverse` |
| Tooltip | `background-inverse`, `text-inverse` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

## Accessibility

- The bar is an image named by the service. Its description gives the uptime, the range, the target and how many periods were down or degraded.
- The bar takes focus. The arrow keys, Home and End move between periods, and each period is announced with its status and detail.
- Down, degraded and maintenance periods are taller than up periods, degraded and maintenance periods have stripes, and every status is named in the tooltip, the announcement and the legend, so color is not the only sign (QA-001).

Keyboard:

| Key | Action |
|---|---|
| Left, Right | Move one period |
| Home, End | Move to the oldest or newest period |
| Escape | Hides the tooltip |

## Content

- Uptime is shown with two decimals, such as 99.71%, because the difference between 99.9% and 99.99% matters. 100% has none (FND-005).
- The detail of a period says what happened and for how long, such as "58 min down".

## Related rules

- Status color follows FND-002 and FND-008.
