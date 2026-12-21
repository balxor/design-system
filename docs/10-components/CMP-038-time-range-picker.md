---
id: CMP-038
title: Time range picker
version: 1.2.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CMP-004@1.11.5, CMP-005@1.12.6, CMP-022@1.7.8, CON-003@1.10.4, FND-004@1.14.0, QA-001@1.6.1]
related: [CMP-002, CMP-028, CMP-036, CON-002, CON-004, DOC-004, FND-003, FND-007, GOV-004, PAT-001, PAT-007, QA-002, REL-001]
---

# Time range picker

## Purpose

A time range picker sets the period that the data on a monitoring page covers, such as the last hour of alerts or a past outage window. One picker controls every chart, table and key figure on the page. A date for a form field, such as a due date, uses the date picker ([CMP-028]).

The auto refresh control sits next to the picker. It reloads the data now or at a chosen interval.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]) and the Service health pilot ([DEC-053]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Trigger: clock icon, the range as text, the time zone, chevron
2. Panel ([CMP-022] popover)
3. Quick ranges: relative periods such as "Last 15 minutes"
4. Custom range: start and end fields ([CMP-004]), time zone select ([CMP-005]), Cancel and Apply buttons
5. Auto refresh: Refresh now icon button and interval select

## Variants

| Variant | Use |
|---|---|
| Relative | A period that ends now and moves with time, such as "Last 1 hour". The default for live monitoring. |
| Absolute | A fixed start and end, such as an outage window under investigation. The data does not move. |
| With auto refresh | Pages that show live data. Auto refresh applies to relative ranges only. |

## States

- Default
- Hover
- Focus
- Open
- Selected quick range
- Error in a custom field: a time in the wrong format, before the earliest data, or an end before the start
- Disabled
- Refreshing: the refresh icon turns, and the button is unavailable until the refresh ends

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default. The fields in the panel use `sm`.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Trigger and auto refresh | `field-01`, `field-hover-01`, `border-strong-01`, `text-primary`, `text-secondary`, `icon-primary` |
| Panel | `layer-01`, `shadow-01`, `border-subtle-01` |
| Quick range | `layer-hover-01`, `layer-selected-01`, `border-interactive` |
| Error | `support-error`, `text-error` |
| Disabled | `text-disabled`, `icon-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Motion | `duration-fast-02`, `duration-slow-02`, `easing-standard-productive` |
| Type | `label-01`, `body-compact-01`, `helper-text-01` |

## Accessibility

- The trigger's accessible name holds the range and the time zone: "Time range: Last 1 hour, Asia/Jakarta". Its `aria-expanded` state says whether the panel is open.
- The panel is a non-modal dialog. Focus moves to the selected quick range when it opens and returns to the trigger when it closes.
- Quick ranges are buttons; the selected one has `aria-pressed="true"`.
- Custom times are typed as YYYY-MM-DD HH:mm on a 24-hour clock, named in the helper text. An invalid field gets the error text and focus.
- The Refresh now button is named. Auto refresh never moves focus.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Opens the panel from the trigger, picks a quick range, or presses a button |
| Tab | Moves through the quick ranges, the fields and the buttons |
| Enter in a field | Applies the custom range |
| Escape | Closes the panel and returns focus to the trigger |

## Content

- Quick ranges start with "Last" and spell out the unit: "Last 15 minutes", "Last 7 days".
- An absolute range is shown as "2026-12-15 08:00 to 2026-12-15 12:00". The time zone shows next to it.
- Error messages say what to enter: "Enter an end time after the start time." ([DOC-004]).

## Related rules

- One time range picker per page, in the page toolbar ([PAT-001]). Every chart, table and key figure on the page follows it, and its subtitle names the range ([CMP-036]).
- The range is part of the page state, so a shared link or a drill-down to another page keeps it ([PAT-007]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-004]: CMP-004-text-input.md
[CMP-005]: CMP-005-select.md
[CMP-022]: CMP-022-popover.md
[CMP-028]: CMP-028-date-picker.md
[CMP-036]: CMP-036-chart.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-053]: ../01-governance/GOV-004-decision-log.md#dec-053-trace-waterfall-and-service-map
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
