---
id: CMP-028
title: Date picker
version: 1.5.3
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.34.0, CON-003@1.10.2, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-004, CMP-022, CON-002, DOC-004, FND-003, GOV-004, PAT-006, PAT-007, QA-002, REL-001]
---

# Date picker

## Purpose

A date picker lets the user type a date or choose it from a calendar. It is used for dates the user knows or plans, such as a due date or a reporting period (PAT-006).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-042. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The inventory in CMP-001 tracks the status.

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

Heights are control sizes (FND-004). `md` is the default.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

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
| Corner radius | `radius-none` (FND-004) |
| Type | `label-01`, `body-compact-01`, `helper-text-01`, `heading-compact-01` |

## Accessibility

- The field accepts typed dates; the calendar is an aid, not the only way to enter a date. The first version accepts the ISO format YYYY-MM-DD, named in the helper text; locale formats follow when a product needs them (GOV-004 DEC-038).
- The calendar is a dialog with a grid; the selected date and today's date are announced.
- The format is in the label or helper text, not only in the placeholder.

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Move one day or one week in the calendar |
| Page Up, Page Down | Previous or next month |
| Home, End | First or last day of the week |
| Enter | Selects the focused date and closes the calendar |
| Escape | Closes the calendar and returns focus to the field |

## Content

- Dates use the format the helper text names. Error messages name the allowed range in that format: "Enter a date from 2027-01-01 to 2027-12-31" (DOC-004).

## Related rules

- Date ranges in filters follow PAT-007.
