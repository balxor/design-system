---
id: CMP-046
title: Log viewer
version: 1.2.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.39.0, CMP-023@1.8.1, CMP-033@1.4.7, CON-003@1.10.4, FND-002@1.8.0, QA-001@1.6.1]
related: [CMP-002, CMP-017, CMP-038, CMP-045, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, FND-007, GOV-004, PAT-007, PAT-011, QA-002, REL-001]
---

# Log viewer

## Purpose

A log viewer shows log entries from services, hosts or devices in time order, so the user can follow what happened, find errors and move from one entry to related entries. It handles many thousands of entries by drawing only the rows in view. A list of records that the user sorts, selects or edits uses the data table ([CMP-017]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Live bar, for live logs: Live or Paused, the pause control and the count of new entries
2. Rows: time, level, source and message, one line each
3. Search highlight in the source and message
4. Detail pane: the full message, every field with filter actions ([CMP-023]) and the raw entry ([CMP-033])

## Variants

| Variant | Use |
|---|---|
| Static | Entries of a finished query and time range ([CMP-038], [CMP-045]). |
| Live | New entries arrive while the viewer is open. The viewer follows the newest entry while it is in view. When the user scrolls up or pauses, it counts new entries instead and offers to jump to them. |

## States

- Default
- Row focused and row selected
- Detail pane open; beside the list on wide screens, below it on narrow screens
- Live, paused, and new entries waiting
- No entries: says that no entries match the query and time range

## Sizes

One row height. The product sets the height of the list, 24rem by default. Long messages are cut at the end of the row; the detail pane shows them in full.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| List and detail pane | `layer-01`, `border-subtle-01` |
| Row hover and selected | `layer-hover-01`, `layer-selected-01` |
| Time and source | `text-secondary` |
| Message and field values | `text-primary` |
| Level icons and row edge | `support-error`, `support-warning`, `support-info` |
| Search highlight | `highlight` |
| Live bar and status dot | `layer-accent-01`, `support-success`, `icon-secondary` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]); the live status dot uses `radius-full` |
| Type | `code-01`, `code-02`, `label-01`, `heading-compact-01`, `body-compact-01` |

## Accessibility

- The list is a grid with the full number of entries in `aria-rowcount` and the position of each drawn row in `aria-rowindex`, so assistive technology reports the real position while only the rows in view exist.
- One row takes focus at a time. The arrow keys, Page Up, Page Down, Home and End move between entries; Enter opens the details.
- The level is written as a word next to its icon, so color is not the only sign ([QA-001]).
- New live entries are not announced one by one; the count of new entries is shown on a button.

Keyboard:

| Key | Action |
|---|---|
| Up, Down | Move one entry |
| Page Up, Page Down | Move one screen of entries |
| Home, End | Move to the first or last entry |
| Enter, Space | Shows the details of the entry |
| Escape | Closes the details |

## Content

- Times are shown as the source wrote them, with milliseconds when the source has them. The page states the time zone ([CMP-038]).
- Field names in the detail pane are the names the user writes in a query ([CMP-045]).

## Related rules

- Filter actions in the detail pane add filters the same way as the page's other filters ([PAT-007]).
- Icons: `CircleX` for errors, `TriangleAlert` for warnings and `Info` for information ([FND-007], [FND-002]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-017]: CMP-017-data-table.md
[CMP-023]: CMP-023-menu.md
[CMP-033]: CMP-033-code-snippet.md
[CMP-038]: CMP-038-time-range-picker.md
[CMP-045]: CMP-045-query-editor.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-007]: ../03-foundations/FND-007-icons.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
