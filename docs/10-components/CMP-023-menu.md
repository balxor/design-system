---
id: CMP-023
title: Menu
version: 1.8.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.41.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-017, CMP-068, CON-002, FND-003, GOV-004, PAT-005, QA-002, REL-001]
---

# Menu

## Purpose

A menu lists actions for an object or an area. The overflow menu is the most common form: an icon button that opens a menu of row or page actions.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-044]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The context menu variant is in Preview as `preview_ContextMenu` ([GOV-004], [DEC-064]). Submenus and items with a check mark were added with [DEC-068]. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Trigger button
2. Menu container
3. Menu items, with optional check mark, shortcut and submenu
4. Divider
5. Danger item (optional, last)

## Variants

| Variant | Use |
|---|---|
| Overflow menu | Opened by an icon button with three dots. |
| Menu button | Opened by a button with a label and a chevron. When one of the actions is the usual one, use a split button ([CMP-068]). |
| Context menu | Opened by a right click, the Menu key or Shift+F10. Its actions are also available elsewhere, for example in the overflow menu of the same row. One context menu can serve a whole list and show the actions of the row under the pointer. |

Every variant can have these items:

| Item | Use |
|---|---|
| Action | The default. |
| Option with a check mark | A setting that is on or off, such as "Show resolved alerts". |
| One choice out of several | A group of items of which one has the check mark, such as a sort order. A divider separates the group from other items. |
| Submenu | A short list of related actions or choices, such as the severities. Use one level. On the small breakpoint ([FND-004]) the submenu opens below its item. |

## States

- Item enabled, hover, focus, disabled
- Option on or off
- Submenu open
- Danger item hover

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens. Item heights.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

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
| Corner radius | `radius-none` ([FND-004]) |
| Type | `body-compact-01` |

## Accessibility

- Follows the WAI-ARIA menu button pattern: `menu` and `menuitem` roles.
- The trigger has `aria-haspopup` and `aria-expanded`. A context menu has no trigger button, so it has a name of its own.
- A context menu stays inside the window, and closes when the page scrolls.
- An option has the role `menuitemcheckbox`, or `menuitemradio` for one choice out of several, with `aria-checked`.
- An item with a submenu has `aria-haspopup` and `aria-expanded`. A submenu opens on a click, or when the pointer rests on its item, and opens to the other side when it does not fit in the window.
- Choosing an item, an option included, closes the menu and returns focus to the trigger.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space, Down | Opens the menu and focuses the first item |
| Menu key, Shift+F10 | Opens the context menu at the focused element |
| Up, Down | Moves between items |
| Right | Opens the submenu and focuses its first item |
| Left | Closes the submenu and returns focus to its item |
| Esc | Closes the menu and returns focus to the trigger, or closes only the submenu that holds focus |
| Typing | Moves to the item that starts with the typed letter |

## Content

- Items are verbs, with an object where needed: "Duplicate", "Export as PDF". One choice out of several is named by its value: "Newest first".
- A shortcut is shown next to its item ([PAT-005]).

## Related rules

- Row actions in data tables use the overflow menu ([CMP-017]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-017]: CMP-017-data-table.md
[CMP-068]: CMP-068-split-button.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-044]: ../01-governance/GOV-004-decision-log.md#dec-044-seven-overlay-and-navigation-components-move-to-preview
[DEC-064]: ../01-governance/GOV-004-decision-log.md#dec-064-the-specified-variants-move-to-preview-and-version-030
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
