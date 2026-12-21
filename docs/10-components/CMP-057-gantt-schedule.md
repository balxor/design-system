---
id: CMP-057
title: Gantt schedule
version: 1.0.3
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-011, CMP-021, CMP-047, CMP-055, CMP-056, CMP-071, CON-002, CON-004, DOC-004, FND-002, FND-003, FND-004, FND-005, GOV-004, PAT-001, QA-002, REL-001]
---

# Gantt schedule

## Purpose

A Gantt schedule shows planned work: each task with its dates on a shared calendar, its progress, and the tasks it waits for. Time inside one request is shown by the trace waterfall ([CMP-047]), and past events by the event timeline ([CMP-056]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-066]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-065]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Summary: number of tasks, period, number of late tasks and tasks at risk, the current date
2. Calendar header with two rows
3. Task name, with an expand control for a group and a status icon
4. Dates
5. Bar, filled by the progress
6. Group bar, from the first to the last day of its tasks
7. Milestone
8. Line from a task to the one that waits for it
9. Line for today

## Variants

| Variant | Use |
|---|---|
| Days | Up to about six weeks. Weekends are shaded. |
| Weeks | Up to about six months. Weeks start on Monday. |
| Months | Longer periods. |

## States

- Default
- Row hover, focus and selected
- Group expanded or collapsed
- Task on track, at risk, late or done

## Sizes

Rows are 40px high (`control-size-md`). The schedule takes the width of its container and the calendar scrolls sideways. The task names stay in place. Below the `md` breakpoint the dates column is hidden from view, and the product shows the dates of the selected task.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Surface and header | `layer-01`, `layer-accent-01`, `border-strong-01`, `border-subtle-01` |
| Row hover, selected row | `background-hover`, `layer-hover-01`, `background-selected`, `layer-selected-01`, `border-interactive` |
| Weekend | `background-hover` |
| Bar, progress, milestone and line for today | `border-interactive`, `layer-02` |
| Late bar | `support-error` |
| Group bar | `border-inverse` |
| Line between tasks | `border-strong-01` |
| Status icons | `support-error`, `support-warning`, `icon-on-warning`, `support-success` |
| Text | `text-primary`, `text-secondary` |
| Expand control | `icon-primary` |
| Focus | `focus` |
| Type | `body-compact-01`, `heading-compact-01`, `label-01`, `helper-text-01` |

## Accessibility

- The schedule is a tree grid. Each row has its level and, for a group, its expanded state. The summary is its description.
- Each row reads as the name, the dates, the status, the progress and the tasks it starts after. The bars and lines are hidden from assistive technology.
- Status is never shown by color alone: at risk, late and done have an icon ([QA-001]).
- Moving with the keyboard scrolls the bar of the focused task into view.

Keyboard:

| Key | Action |
|---|---|
| Up, Down | Move one task |
| Right | Expands a group, or moves to its first task |
| Left | Collapses a group, or moves to the group of the task |
| Home, End | Move to the first or last task |
| Enter, Space | Selects the task |

## Content

- The last day of a task is included: a task from 7 to 8 December takes two days.
- Names are short and start with a verb: "Copy the archive".

## Related rules

- The schedule does not change dates. A task is edited in a form, such as a side panel ([CMP-021]), which works with the keyboard and checks the dates. The selected task is shown in a bottom drawer ([CMP-055]).
- The Schedule template in [PAT-001] combines these parts. A content switcher ([CMP-011]) changes the scale.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-011]: CMP-011-content-switcher.md
[CMP-021]: CMP-021-side-panel.md
[CMP-047]: CMP-047-trace-waterfall.md
[CMP-055]: CMP-055-bottom-drawer.md
[CMP-056]: CMP-056-event-timeline.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-065]: ../01-governance/GOV-004-decision-log.md#dec-065-six-components-for-page-structure-schedules-and-history
[DEC-066]: ../01-governance/GOV-004-decision-log.md#dec-066-the-page-structure-schedule-and-history-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
