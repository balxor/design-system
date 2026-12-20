---
id: CMP-007
title: Radio button
version: 1.4.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-005, CON-002, FND-003, GOV-004, PAT-010, QA-002, REL-001]
---

# Radio button

## Purpose

Radio buttons let the user choose exactly one option from two to about seven options that are all visible.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-042]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Circle, 16 by 16px
2. Selected dot
3. Label
4. Group label
5. Helper text or error message

## Variants

| Variant | Use |
|---|---|
| Vertical | Default. One option per line. |
| Horizontal | Up to three short options on one line. |

## States

- Unselected
- Selected
- Hover
- Focus
- Disabled
- Read-only
- Error
- Warning

## Sizes

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Circle border and dot | `icon-primary` |
| Label | `text-primary` |
| Error | `support-error`, `text-error` |
| Disabled | `icon-disabled`, `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-full` |
| Type | `body-compact-01` |

## Accessibility

- Built on native `input type="radio"` elements in a `fieldset` with a `legend`.
- One option is selected by default unless the user must make a deliberate choice.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves focus into the group, to the selected option |
| Up, Down, Left, Right | Selects the previous or next option |

## Content

- The options do not overlap and cover every case. Add "Other" or "None" where needed.

## Related rules

- A list of more than about seven options uses a select ([CMP-005]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-005]: CMP-005-select.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
