---
id: CMP-071
title: Event calendar
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-011, CMP-028, CMP-056, CMP-057, CON-002, CON-004, DOC-004, FND-002, FND-003, FND-004, FND-005, GOV-004, QA-002, REL-001]
---

# Event calendar

## Purpose

An event calendar shows what happens on which day: planned changes, on-call duty or maintenance. Work with progress and with tasks that wait for each other is shown in a Gantt schedule ([CMP-057]), events in the past as a history in an event timeline ([CMP-056]), and one date is chosen with a date picker ([CMP-028]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-076]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-075]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Buttons to the previous and next month or week, and "Today"
2. Month or week as a heading
3. Choice of view
4. Days with their events
5. "More" with the number of events that do not fit
6. Legend of the categories

## Variants

| Variant | Use |
|---|---|
| Month | Default. Up to three lines of events for each day, then "2 more", which opens the full day. |
| Week | One week with every event in full. |
| List | The events of the month under the day on which they start. |

## States

- Day: default, today, outside the month
- Event: default, hover, focus, selected
- Event that started before or continues after the week
- Full day open
- No events

## Sizes

The calendar takes the width of its container. Below 560px the month and the week are shown as a list, because text does not fit into the days.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Grid | `layer-01`, `border-subtle-01` |
| Day outside the month | `background`, `text-secondary` |
| Today | `button-primary`, `text-on-color` |
| Event | `layer-accent-01`, `layer-accent-hover-01`, `text-primary` |
| Selected event | `layer-selected-01`, `border-interactive` |
| Bar of a category | `data-viz-categorical-01` and following |
| Event without a category | `border-strong-01` |
| Full day | `layer-01`, `shadow-01` |
| Focus | `focus` |
| Type | `heading-compact-02`, `heading-compact-01`, `body-compact-01`, `label-01` |

## Accessibility

- The month and the week follow the WAI-ARIA grid pattern, with one stop in the tab order. A day gives its full date and the number of its events: "Wednesday, 16 December 2026, 5 events" ([QA-001]).
- An event gives its title, its full dates or times and its category, so the color of the bar is never the only sign.
- The full day is a dialog named by its date. Focus moves into it, and Esc returns focus to the button.
- The heading with the month is announced when it changes.

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Moves by day and by week |
| Home, End | Moves to the first or last day of the week |
| Page Up, Page Down | Moves by one month, or by one week in the week view |
| Enter, Space on a day | Moves to the events of the day |
| Up, Down on an event | Moves between the events of the day |
| Enter, Space on an event | Opens the event |
| Esc | Returns from an event to its day, or closes the full day |

## Content

- The title of an event starts with the word that matters: "Firewall upgrade", not "Change 1042: firewall upgrade".
- "No events in December 2026." names the period.

## Related rules

- At most five categories. Each has a name in the legend.
- The last day of an event for whole days is included. An event that ends at midnight does not appear on the next day.
- The locale sets the first day of the week, the names of days and months, and the time format. Without a locale the week starts on Monday and times have 24 hours ([DOC-004]).
- Times have no zone. The product turns them into the zone of the user and names the zone next to the calendar.
- Moving an event by dragging and creating an event in the grid are not part of the component. A product opens a form for both.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-028]: CMP-028-date-picker.md
[CMP-056]: CMP-056-event-timeline.md
[CMP-057]: CMP-057-gantt-schedule.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-075]: ../01-governance/GOV-004-decision-log.md#dec-075-split-button-edit-in-place-treemap-and-event-calendar
[DEC-076]: ../01-governance/GOV-004-decision-log.md#dec-076-split-button-edit-in-place-treemap-and-event-calendar-move-to-preview
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
