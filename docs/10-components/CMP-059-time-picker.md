---
id: CMP-059
title: Time picker
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.7.0]
related: [CMP-005, CMP-028, CMP-038, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, QA-002, REL-001]
---

# Time picker

## Purpose

A time picker enters a time of day. A date and time picker enters one moment, such as the end of a quiet period. A period for a whole page is set with the time range picker ([CMP-038]), and a date without a time with the date picker ([CMP-028]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Field that accepts typed text
3. Button with a clock icon that opens the list
4. List of times
5. Helper text with the format, or error text

## Variants

| Variant | Use |
|---|---|
| Time | `TimePicker`. One field. |
| Date and time | `DateTimePicker`. A date picker and a time picker under one label, with one value and one error text. The value is empty until both parts are filled. |

## States

- Enabled, hover, focus
- List open
- Error
- Disabled
- Read-only

## Sizes

sm, md and lg, with the control heights of [FND-004]. The date and the time stand next to each other from the `md` breakpoint and under each other below it.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Field | `field-01`, `field-hover-01`, `border-strong-01` |
| Read-only field | `border-subtle-01`, `icon-disabled` |
| Value, label, helper | `text-primary`, `text-secondary`, `text-helper` |
| List, option hover, selected option | `layer-01`, `layer-hover-01`, `layer-selected-01` |
| Error | `support-error`, `text-error` |
| Disabled | `text-disabled`, `icon-disabled` |
| Focus | `focus` |
| Type | `body-compact-01`, `label-01`, `helper-text-01` |

## Accessibility

- The field follows the WAI-ARIA combobox pattern: focus stays in the field and `aria-activedescendant` names the active time ([QA-001]).
- Typing is always possible, so the list is a help and not the only way. The clock button is for the pointer; the keyboard opens the list with the arrow keys.
- The date and time picker is a `fieldset` named by its label. Its fields are named "Date" and "Time".
- The format is visible as helper text and is connected to the field.

Keyboard:

| Key | Action |
|---|---|
| Down, Up | Opens the list at the time in the field, then moves through it |
| Enter | Chooses the active time |
| Esc | Closes the list and keeps the text |
| Tab | Checks the typed time and moves on |

## Content

- The default helper text is the format: "Format: HH:MM".
- State the time zone when the reader can be in another one: "Times are in WIB (UTC+7)".
- An error says what is allowed: "Enter a time from 20:00 to 23:45".

## Related rules

- The field reads 14:30, 14.30, 1430, 9 and 2:30 pm. It writes the time as the locale of the user does. The value is always in 24 hours: "14:30", and "2026-12-20T14:30" for a date and time.
- Locales that use other words than AM and PM for the parts of the day are shown in 24 hours, so that a typed time can always be read.
- The list has a step of 30 minutes by default. Any minute can be typed.
- The value has no time zone. The product adds the zone before it stores the value.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-028]: CMP-028-date-picker.md
[CMP-038]: CMP-038-time-range-picker.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
