---
id: CMP-051
title: Slider
version: 1.3.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CMP-004@1.11.5, CON-003@1.10.4, QA-001@1.7.0]
related: [CMP-003, CMP-029, CMP-040, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, QA-002, REL-001]
---

# Slider

## Purpose

A slider sets one number within a range, such as an alert threshold, a sample rate or a retention period, when the position in the range matters more than an exact value. A number field next to the slider takes an exact value. When the user only types a number, use a number input ([CMP-029]). A meter ([CMP-040]) shows a value and cannot be changed.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Service health pilot ([DEC-053]). The range variant was added with [DEC-068] as `preview_RangeSlider`. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Lowest value
3. Track, filled up to the handle
4. Handle
5. Highest value
6. Number field (optional)
7. Helper text or error message

## Variants

| Variant | Use |
|---|---|
| With number field | The default. The user drags the handle or types the value. |
| Without number field | When an approximate value is enough, such as a sample rate. The value is still read by screen readers. |
| Range | Two handles set the lowest and the highest value of a range, such as a risk score from 60 to 90. With or without number fields. |

## States

- Enabled, hover, focus
- Dragging
- Disabled
- Invalid: the number field holds a value outside the range; the slider keeps the last valid value
- Range: a handle stops at the other handle, so the lower value is never above the upper value

## Sizes

One size. The track takes the space left in the row, with a minimum width; the number field has a fixed width. On the small breakpoint ([FND-004]) the two number fields of a range are below the track.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Track, filled part | `border-inverse` |
| Track, empty part | `border-subtle-01` |
| Handle | `layer-selected-inverse` |
| Disabled handle and text | `border-disabled`, `text-disabled` |
| Number field | `field-01`, `field-hover-01`, `border-strong-01` |
| Labels and limits | `text-primary`, `text-secondary`, `text-helper` |
| Error | `support-error`, `text-error` |
| Focus ring | `focus`, `background` |
| Corner radius | `radius-full` for the handle, `radius-none` for the field ([FND-004]) |
| Type | `label-01`, `body-compact-01`, `helper-text-01` |

## Accessibility

- The slider is a native range input and the number field a native number input. Both are named by the visible label.
- The slider gives its value in words through `aria-valuetext`, such as "70%", so the unit is read.
- A range is a group named by the visible label. Its controls are named "Risk score, from" and "Risk score, to". A press on the track moves the nearest handle.
- A value outside the range in the number field sets `aria-invalid` and shows the error "Enter a value from 50% to 90%."
- In forced colors mode the browser draws the slider.

Keyboard:

| Key | Action |
|---|---|
| Left, Down | Lowers the value by one step |
| Right, Up | Raises the value by one step |
| Page Down, Page Up | Lowers or raises the value by a larger step |
| Home, End | Sets the lowest or highest value |

## Content

- The label names the setting and, when it has one, the unit: "Retention (days)".
- The lowest and highest values are written with the same format as the value ([FND-005]).
- Helper text says what the value changes: "Hosts at or above this CPU use show as Warning."

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-029]: CMP-029-number-input.md
[CMP-040]: CMP-040-meter.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-053]: ../01-governance/GOV-004-decision-log.md#dec-053-trace-waterfall-and-service-map
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
