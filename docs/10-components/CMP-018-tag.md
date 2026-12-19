---
id: CMP-018
title: Tag
version: 2.9.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CON-003@1.10.1, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-022, CMP-027, CON-002, ENG-002, FND-001, FND-003, GOV-004, PAT-002, QA-002, QA-003, REL-001]
---

# Tag

## Purpose

A tag labels an item with a category or a filter value. A tag does not show status: tag colors only categorize (QA-003 DQ-23). Status uses the status indicator (CMP-027).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The selectable and operational variants are in Labs as `SelectableTag` and `OperationalTag` in `@balxor/react/labs` until the review for Preview (GOV-004, DEC-063). The inventory in CMP-001 tracks the status.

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

Tag heights, from `spacing-06` and `spacing-07` (FND-004). Tags are not controls and have their own sizes. There is no 18px size, because no token gives that height.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Background, text, border and hover for each color | `tag-background-<color>`, `tag-color-<color>`, `tag-border-<color>`, `tag-hover-<color>`, where the color is gray, cool-gray, warm-gray, red, magenta, purple, blue, cyan, teal or green |
| Selectable tag, selected, hover | `background-inverse`, `text-inverse`, `background-inverse-hover` |
| Disabled | `layer-01`, `text-disabled`, `border-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `label-01` |

The `tag-*` tokens are component tokens (FND-001) in `tokens/components/tag.json`. Only this component uses them.

## Accessibility

- A read-only tag is text, not a control.
- The button of a dismissible tag has a name such as "Remove filter: Active".
- A selectable tag is a button with `aria-pressed`. The label does not change when it is selected. Several selectable tags form a group with a name.
- An operational tag is a button with `aria-expanded`. Its popover follows CMP-022: focus moves into it, and Esc closes it and returns focus.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Removes, selects or opens the tag |
| Delete, Backspace | Removes a dismissible tag that has focus |
| Esc | Closes the popover of an operational tag |

## Content

- Tag labels are one to three words in sentence case.
- Red and green tags do not mean error or success. Status uses the status indicator (CMP-027).

## Related rules

- Filters in a saved view appear as dismissible tags (PAT-002).
