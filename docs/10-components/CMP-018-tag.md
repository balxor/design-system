---
id: CMP-018
title: Tag
version: 2.8.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-16
depends_on: [CMP-001@2.32.0, CON-003@1.10.0, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.0, QA-001@1.6.0]
related: [CMP-027, CON-002, ENG-002, FND-001, FND-003, GOV-004, PAT-002, QA-002, QA-003, REL-001]
---

# Tag

## Purpose

A tag labels an item with a category or a filter value. A tag does not show status: tag colors only categorize (QA-003 DQ-23). Status uses the status indicator (CMP-027).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@dtrust/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The inventory in CMP-001 tracks the status.

## Anatomy

1. Container
2. Label
3. Icon (optional)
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
| Disabled | `layer-01`, `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `label-01` |

The `tag-*` tokens are component tokens (FND-001) in `tokens/components/tag.json`. Only this component uses them.

## Accessibility

- A read-only tag is text, not a control.
- Dismissible and selectable tags are buttons with names such as "Remove filter: Active".

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Removes, selects or opens the tag |
| Delete, Backspace | Removes a dismissible tag that has focus |

## Content

- Tag labels are one to three words in sentence case.
- Red and green tags do not mean error or success. Status uses the status indicator (CMP-027).

## Related rules

- Filters in a saved view appear as dismissible tags (PAT-002).
