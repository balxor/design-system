---
id: CMP-018
title: Tag
version: 2.10.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.1.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CMP-022, CMP-027, CON-002, ENG-002, FND-001, FND-003, GOV-004, PAT-002, QA-002, QA-003, REL-001]
---

# Tag

## Purpose

A tag labels an item with a category or a filter value. A tag does not show status: tag colors only categorize ([QA-003] [DQ-23]). Status uses the status indicator ([CMP-027]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The selectable and operational variants are in Preview as `preview_SelectableTag` and `preview_OperationalTag` ([GOV-004], [DEC-064]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Container
2. Label
3. Icon (optional). The operational tag has a chevron.
4. Close button (dismissible tag only)

## Variants

| Variant | Use |
|---|---|
| Read-only | A label. |
| Dismissible | A filter value the user can remove. |
| Selectable | A filter the user can turn on or off. |
| Operational | Opens a popover with more detail. |
| Highlight | A gold tag with dark text that marks a new or featured item, such as "New" next to a navigation item or a title. At most one on a screen area. It never shows status or severity ([FND-002]). |

## States

- Enabled
- Hover (interactive tags)
- Selected
- Focus
- Disabled

## Sizes

| Size | Value |
|---|---|
| md | 24px |
| lg | 32px |

Tag heights, from `spacing-06` and `spacing-07` ([FND-004]). Tags are not controls and have their own sizes. There is no 18px size, because no token gives that height.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Background, text, border and hover for each color | `tag-background-<color>`, `tag-color-<color>`, `tag-border-<color>`, `tag-hover-<color>`, where the color is gray, cool-gray, warm-gray, red, magenta, purple, blue, cyan, teal, green or gold |
| Selectable tag, selected, hover | `background-inverse`, `text-inverse`, `background-inverse-hover` |
| Disabled | `layer-01`, `text-disabled`, `border-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `label-01` |

The `tag-*` tokens are component tokens ([FND-001]) in `tokens/components/tag.json`. Only this component uses them.

## Accessibility

- A read-only tag is text, not a control.
- The button of a dismissible tag has a name such as "Remove filter: Active".
- A selectable tag is a button with `aria-pressed`. The label does not change when it is selected. Several selectable tags form a group with a name.
- An operational tag is a button with `aria-expanded`. Its popover follows [CMP-022]: focus moves into it, and Esc closes it and returns focus.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Removes, selects or opens the tag |
| Delete, Backspace | Removes a dismissible tag that has focus |
| Esc | Closes the popover of an operational tag |

## Content

- Tag labels are one to three words in sentence case.
- Red and green tags do not mean error or success. Status uses the status indicator ([CMP-027]).

## Related rules

- Filters in a saved view appear as dismissible tags ([PAT-002]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-027]: CMP-027-status-indicator.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-064]: ../01-governance/GOV-004-decision-log.md#dec-064-the-specified-variants-move-to-preview-and-version-030
[DQ-23]: ../04-quality/QA-003-design-quality-rules.md#dq-23
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
