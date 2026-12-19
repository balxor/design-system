---
id: CMP-023
title: Menu
version: 1.7.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CON-003@1.10.1, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-017, CON-002, FND-003, GOV-004, PAT-005, QA-002, REL-001]
---

# Menu

## Purpose

A menu lists actions for an object or an area. The overflow menu is the most common form: an icon button that opens a menu of row or page actions.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-044. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The context menu variant is in Labs as `ContextMenu` in `@balxor/react/labs` until the review for Preview (GOV-004, DEC-063). The inventory in CMP-001 tracks the status.

## Anatomy

1. Trigger button
2. Menu container
3. Menu items, with optional icon and shortcut
4. Divider
5. Danger item (optional, last)

## Variants

| Variant | Use |
|---|---|
| Overflow menu | Opened by an icon button with three dots. |
| Menu button | Opened by a button with a label and a chevron. |
| Context menu | Opened by a right click, the Menu key or Shift+F10. Its actions are also available elsewhere, for example in the overflow menu of the same row. One context menu can serve a whole list and show the actions of the row under the pointer. |

## States

- Item enabled, hover, focus, disabled
- Danger item hover

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes (FND-004). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens. Item heights.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Container | `layer-01` |
| Shadow | `shadow-01` |
| Item hover, selected | `layer-hover-01`, `layer-selected-01` |
| Text and icons | `text-primary`, `icon-primary` |
| Shortcut text | `text-secondary` |
| Danger item hover | `button-danger-primary`, `text-on-color` |
| Divider | `border-subtle-01` |
| Disabled | `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `body-compact-01` |

## Accessibility

- Follows the WAI-ARIA menu button pattern: `menu` and `menuitem` roles.
- The trigger has `aria-haspopup` and `aria-expanded`. A context menu has no trigger button, so it has a name of its own.
- A context menu stays inside the window, and closes when the page scrolls.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space, Down | Opens the menu and focuses the first item |
| Menu key, Shift+F10 | Opens the context menu at the focused element |
| Up, Down | Moves between items |
| Esc | Closes the menu and returns focus to the trigger |
| Typing | Moves to the item that starts with the typed letter |

## Content

- Items are verbs, with an object where needed: "Duplicate", "Export as PDF".
- A shortcut is shown next to its item (PAT-005).

## Related rules

- Row actions in data tables use the overflow menu (CMP-017).
