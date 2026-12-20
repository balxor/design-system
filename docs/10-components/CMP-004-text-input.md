---
id: CMP-004
title: Text input
version: 1.11.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.41.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CON-002, DOC-004, ENG-002, FND-003, GOV-004, PAT-002, QA-002, REL-001]
---

# Text input

## Purpose

A text input collects one line of text. A text area collects several lines. Both share this specification.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The text area variant with a character count is in Preview as `preview_TextArea` ([GOV-004], [DEC-059]). The password variant was added to the component in Preview with [GOV-004] [DEC-063]. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Field
3. Placeholder text (optional): an example, never the label
4. Helper text (optional)
5. Error or warning message with icon
6. Character counter (optional, text area)

## Variants

| Variant | Use |
|---|---|
| Default | One line of text. |
| Password | Hides the value, with a button to show and hide it. |
| Text area | Several lines. Grows to a maximum height, then scrolls. |
| Read-only | Shows a value the user can select and copy but not change. |

## States

- Enabled
- Hover
- Focus
- Filled
- Error
- Warning
- Disabled
- Read-only

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Field background on each layer, hover | `field-01`, `field-02`, `field-03`, `field-hover-01`, `field-hover-02`, `field-hover-03` |
| Bottom border | `border-strong-01`, `border-strong-02`, `border-strong-03` |
| Label and helper text | `text-secondary`, `text-helper` |
| Value and placeholder | `text-primary`, `text-placeholder` |
| Error | `support-error`, `text-error` |
| Warning icon | `support-warning` |
| Show and hide button, hover, disabled | `icon-primary`, `layer-hover-01`, `icon-disabled` |
| Disabled | `text-disabled`, `border-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `label-01`, `body-compact-01`, `helper-text-01` |

## Accessibility

- Built on the native `input` or `textarea` element with a visible `label`.
- Helper text and error messages are linked to the field with `aria-describedby`.
- The button of the password variant is named after the field and its action, such as "Show Password" or "Hide Password". Showing the value does not move focus. In the code, `type="password"` adds the button.
- An error sets `aria-invalid="true"` and is announced when it appears.
- A text area with a character limit shows the count next to the label, such as "21/200". The limit is part of the description of the field. The number of characters left is announced only near the limit, and text over the limit is an error that says how many characters to remove.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves focus into and out of the field, and to the show and hide button |
| Enter, Space | Shows or hides the value when the button has focus |

## Content

- Every field has a visible label. Placeholder text is never the label ([DOC-004]).
- An error message states what is wrong and how to fix it: "Enter a date after 1 January 2026".

## Related rules

- Saving behavior follows [PAT-002].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DEC-063]: ../01-governance/GOV-004-decision-log.md#dec-063-code-for-the-specified-variants-that-were-missing
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
