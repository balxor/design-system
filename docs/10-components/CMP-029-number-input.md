---
id: CMP-029
title: Number input
version: 1.4.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-19
depends_on: [CMP-001@2.32.1, CON-003@1.10.1, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-002, CMP-004, CON-002, DOC-004, FND-003, GOV-004, PAT-006, PAT-010, QA-002, REL-001]
---

# Number input

## Purpose

A number input collects a whole or decimal number within limits, such as a quantity, a port or a retention period in days. The user types the value or changes it in steps (PAT-006).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-042. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The inventory in CMP-001 tracks the status.

## Anatomy

1. Label, with the unit when the value has one: "Retention (days)"
2. Number field
3. Decrement and increment buttons
4. Helper text with the allowed range, or error message

## Variants

| Variant | Use |
|---|---|
| Default | With increment and decrement buttons, for small adjustments. |
| Without steppers | For values that are usually typed, such as an amount. |

## States

- Default
- Hover
- Focus
- Disabled
- Read-only
- Error, when the value is outside the limits or not a number
- Warning
- Minimum or maximum reached: the matching step button is disabled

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
| Step buttons | `icon-primary`, `layer-hover-01`, `border-subtle-01` |
| Label, value, helper | `text-secondary`, `text-primary`, `text-helper` |
| Error | `support-error`, `text-error` |
| Disabled | `text-disabled`, `icon-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `label-01`, `body-compact-01`, `helper-text-01` |

## Accessibility

- Built on a text input with `inputmode="decimal"` or `inputmode="numeric"`, not on `type="number"`, so the value is read correctly and the scroll wheel does not change it.
- The step buttons have accessible names, such as "Increase retention", and are not in the tab order; the arrow keys do the same.

Keyboard:

| Key | Action |
|---|---|
| Arrow Up, Arrow Down | Increase or decrease by one step |
| Page Up, Page Down | Increase or decrease by ten steps |
| Home, End | Set the minimum or maximum |

## Content

- Helper text states the range and unit: "1 to 365 days".

## Related rules

- Values are validated when the field loses focus (PAT-006).
