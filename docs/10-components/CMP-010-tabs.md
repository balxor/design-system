---
id: CMP-010
title: Tabs
version: 1.6.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.1.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CMP-067, CON-002, FND-003, FND-007, GOV-004, PAT-001, PAT-002, QA-002, REL-001]
---

# Tabs

## Purpose

Tabs switch between views of the same object or page without leaving the page.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-044]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). Icons, closable tabs and scroll buttons were added with [DEC-068], and the count with [DEC-072]. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Tab list
2. Tab label, with optional icon and count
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

- Icons: an icon ([FND-007]) before each label. Every tab of the list has an icon, or none has.
- Count: a count badge ([CMP-067]) after the label, such as the number of open alerts. The count is part of the name of the tab.
- Closable tabs: for objects that the user opened, such as several hosts. A tab that is always present has no close button. The product removes the tab, and may first ask the user about unsaved changes ([PAT-002]).
- Overflow: when the tabs are wider than the page area, scroll buttons appear at both ends and the selected tab scrolls into view. No setting is needed.

## States

- Enabled
- Hover
- Selected
- Focus
- Disabled

## Sizes

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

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

- Follows the WAI-ARIA tabs pattern: `tablist`, `tab` and `tabpanel` ([QA-001]).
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

- The create and edit templates use tabs for long forms ([PAT-001]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-067]: CMP-067-count-badge.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-044]: ../01-governance/GOV-004-decision-log.md#dec-044-seven-overlay-and-navigation-components-move-to-preview
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-007]: ../03-foundations/FND-007-icons.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
