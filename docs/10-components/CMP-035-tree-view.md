---
id: CMP-035
title: Tree view
version: 1.3.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.36.0, CON-003@1.10.3, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-009, CMP-014, CMP-016, CON-002, DOC-004, FND-003, FND-007, GOV-004, QA-002, REL-001]
---

# Tree view

## Purpose

A tree view shows a hierarchy the user moves through and selects from, such as environments, clusters and services, or folders and files. Page navigation uses the side navigation of the UI shell (CMP-014), not a tree view.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-046. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The inventory in CMP-001 tracks the status.

## Anatomy

1. Node row: expand and collapse chevron, optional icon (FND-007), label
2. Child nodes, indented one level per depth
3. Optional count or status after the label

## Variants

| Variant | Use |
|---|---|
| Default | Labels only. |
| With icons | Each node type has its own icon, such as a server or a folder. |

## States

- Collapsed
- Expanded
- Hover
- Selected
- Focus
- Disabled node
- Loading children: inline loading in place of the child rows (CMP-016)

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |

One size. Each level is indented by `spacing-05` (FND-004).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Node label and icon | `text-secondary`, `icon-secondary` |
| Hover | `layer-hover-01` |
| Selected node | `layer-selected-01`, `text-primary`, `icon-primary`, `border-interactive` |
| Disabled | `text-disabled`, `icon-disabled` |
| Focus | `focus` |
| Type | `body-compact-01` |

## Accessibility

- Uses the ARIA tree pattern: `tree`, `treeitem` and `group`, with `aria-expanded` on parent nodes and `aria-selected` on the selected node.
- The tree is one tab stop; arrow keys move within it.

Keyboard:

| Key | Action |
|---|---|
| Arrow Up, Arrow Down | Moves to the previous or next visible node |
| Arrow Right | Expands a collapsed node, or moves to its first child |
| Arrow Left | Collapses an expanded node, or moves to its parent |
| Home, End | Moves to the first or last visible node |
| Enter | Selects the focused node |
| A character key | Moves to the next node whose label starts with it |

## Content

- Labels are the names of the objects, not descriptions. A long label is truncated, with the full text in a tooltip.

## Related rules

- A tree deeper than four levels needs a search field above it (CMP-009).
