---
id: CMP-010
title: Tabs
version: 1.5.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.37.0, CON-003@1.10.3, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CON-002, FND-003, FND-007, GOV-004, PAT-001, PAT-002, QA-002, REL-001]
---

# Tabs

## Purpose

Tabs switch between views of the same object or page without leaving the page.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-044. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). Icons, closable tabs and scroll buttons were added with DEC-068. The inventory in CMP-001 tracks the status.

## Anatomy

1. Tab list
2. Tab label, with optional icon
3. Close button (optional)
4. Selected indicator
5. Scroll buttons, only when the tabs do not fit
6. Tab panel

## Variants

| Variant | Use |
|---|---|
| Line | Default. A line marks the selected tab. |
| Contained | Tabs on a filled background, for tabs placed on a layer. |

Both variants can add:

- Icons: an icon (FND-007) before each label. Every tab of the list has an icon, or none has.
- Closable tabs: for objects that the user opened, such as several hosts. A tab that is always present has no close button. The product removes the tab, and may first ask the user about unsaved changes (PAT-002).
- Overflow: when the tabs are wider than the page area, scroll buttons appear at both ends and the selected tab scrolls into view. No setting is needed.

## States

- Enabled
- Hover
- Selected
- Focus
- Disabled

## Sizes

One size. The component takes its height from its text and the spacing tokens (FND-004).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Selected indicator | `border-interactive` |
| Base line | `border-subtle-01` |
| Contained tab background, hover, selected | `layer-accent-01`, `layer-accent-hover-01`, `layer-01` |
| Label | `text-secondary`, `text-primary` |
| Close and scroll buttons | `icon-primary`, `icon-secondary`, `icon-disabled`, `background-hover` |
| Disabled | `text-disabled` |
| Focus | `focus` |
| Type | `body-compact-01`; `heading-compact-01` for the selected tab |

## Accessibility

- Follows the WAI-ARIA tabs pattern: `tablist`, `tab` and `tabpanel` (QA-001).
- Tab moves focus into the panel; the arrow keys move between tabs.
- The close button is for the pointer. With the keyboard, Delete closes the focused tab, and the tab says so in its description. Focus then moves to the next tab, or to the one before it at the end of the list.
- The scroll buttons are for the pointer and are hidden from assistive technology, because the arrow keys reach every tab.

Keyboard:

| Key | Action |
|---|---|
| Left, Right | Moves to the previous or next tab |
| Home, End | Moves to the first or last tab |
| Enter, Space | Selects the tab when tabs do not select on focus |
| Delete | Closes the focused tab, when it can be closed |

## Content

- Tab labels are one or two words and describe the content of the panel.

## Related rules

- The create and edit templates use tabs for long forms (PAT-001).
