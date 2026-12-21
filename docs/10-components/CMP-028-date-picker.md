---
id: CMP-028
title: Date picker
version: 1.6.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.1.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CMP-004, CMP-022, CON-002, DOC-004, FND-003, GOV-004, PAT-006, PAT-007, QA-002, REL-001]
---

# Date picker

## Purpose

A date picker lets the user type a date or choose it from a calendar. It is used for dates the user knows or plans, such as a due date or a reporting period ([PAT-006]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-042]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The formats of the user's locale and the month variant were added with [DEC-068]. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Date field, with the date format as placeholder
3. Calendar icon button
4. Calendar: month and year heading, previous and next month buttons, weekday names, day grid
5. Helper text or error message

## Variants

| Variant | Use |
|---|---|
| Simple | A text field without calendar, for dates the user knows by heart, such as a date of birth. |
| Single | One date, typed or chosen in the calendar. |
| Range | A start and an end date, in two linked fields and one calendar. |
| Month | A whole month, such as a reporting month. The calendar shows the twelve months of a year. |

Each variant can follow the locale of the user. The locale sets the order and separators of the date, the names of the months and weekdays, and the first day of the week. The calendar is always Gregorian. The product receives ISO dates (YYYY-MM-DD, or YYYY-MM for a month) in every locale.

| Locale | Example | First day of the week |
|---|---|---|
| None | 2026-12-18 | Monday |
| Indonesian, `id-ID` | 18/12/2026 | Sunday |
| English (United States), `en-US` | 12/18/2026 | Sunday |
| German, `de-DE` | 18.12.2026 | Monday |

## States

- Default
- Hover
- Focus
- Open, with today and the selected date or range marked
- Disabled
- Read-only
- Error, such as an invalid date or an end date before the start date
- Warning
- Dates outside the allowed range shown as unavailable

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Field and border | `field-01`, `field-02`, `field-hover-01`, `field-hover-02`, `border-strong-01`, `border-strong-02` |
| Label, value, placeholder, helper | `text-secondary`, `text-primary`, `text-placeholder`, `text-helper` |
| Calendar surface | `layer-01`, `layer-hover-01` |
| Selected day and range | `interactive`, `text-on-color`, `highlight` |
| Today marker | `interactive` |
| Unavailable day | `text-disabled` |
| Error | `support-error`, `text-error` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `label-01`, `body-compact-01`, `helper-text-01`, `heading-compact-01` |

## Accessibility

- The field accepts typed dates; the calendar is an aid, not the only way to enter a date. The helper text names the format: that of the locale, or YYYY-MM-DD when the product sets no locale. The field also accepts other separators, numbers without a leading zero, and the ISO format in every locale.
- The calendar is a dialog with a grid; the selected date and today's date are announced.
- The format is in the label or helper text, not only in the placeholder.
- The names of months and weekdays carry the language of the locale, so a screen reader pronounces them correctly.

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Move one day or one week in the calendar; one month or one row of months in the month variant |
| Page Up, Page Down | Previous or next month; previous or next year in the month variant |
| Home, End | First or last day of the week; January or December in the month variant |
| Enter | Selects the focused date and closes the calendar |
| Escape | Closes the calendar and returns focus to the field |

## Content

- Dates use the format the helper text names. Error messages name the allowed range in that format: "Enter a date from 2027-01-01 to 2027-12-31" ([DOC-004]).

## Related rules

- Date ranges in filters follow [PAT-007].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
