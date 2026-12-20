---
id: CMP-006
title: Checkbox
version: 1.5.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-008, CMP-017, CON-002, FND-003, GOV-004, PAT-010, QA-002, REL-001]
---

# Checkbox

## Purpose

A checkbox turns one option on or off, or selects several options from a list. A setting that takes effect at once uses a toggle ([CMP-008]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-042]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Box, 16 by 16px
2. Checkmark or indeterminate mark
3. Label
4. Group label (for a group)
5. Helper text or error message

## Variants

| Variant | Use |
|---|---|
| Single | One option, such as agreeing to terms. |
| Group | Several independent options under one group label. |

## States

- Unselected
- Selected
- Indeterminate, when some items in a nested list are selected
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
| Box border | `icon-primary` |
| Selected box and mark | `icon-primary`, `icon-inverse` |
| Label | `text-primary` |
| Error | `support-error`, `text-error` |
| Disabled | `icon-disabled`, `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `body-compact-01` |

## Accessibility

- Built on the native `input type="checkbox"` with a `label`.
- A group uses `fieldset` and `legend`.
- The label is part of the target, so the target meets the size in [QA-001].

Keyboard:

| Key | Action |
|---|---|
| Space | Selects or clears the checkbox |
| Tab | Moves to the next checkbox or control |

## Content

- Labels are positive: "Send me reminders", not "Do not send me reminders".

## Related rules

- Row selection in data tables uses checkboxes ([CMP-017]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-008]: CMP-008-toggle.md
[CMP-017]: CMP-017-data-table.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
