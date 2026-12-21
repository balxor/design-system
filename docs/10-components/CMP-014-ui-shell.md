---
id: CMP-014
title: UI shell
version: 2.13.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@3.0.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.8.0]
related: [CMP-015, CMP-023, CMP-037, CMP-067, CON-002, ENG-002, FND-003, GOV-004, PAT-005, QA-002, REL-001]
---

# UI shell

## Purpose

The UI shell is the frame of every DTrust product: a header across the top and, where the product has several areas, a side navigation.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The header user menu is in Preview as `preview_HeaderUserMenu` ([GOV-004], [DEC-059]). The side navigation with groups, icons, a rail and a menu button on small screens was added to the component in Preview with [GOV-004] [DEC-063]. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Header: DTrust brand mark, product name, global actions, command palette button, notification panel button ([CMP-037]), user menu
   A banner ([CMP-015]) sits below the header, across the full width, when one is shown.
2. Side navigation: links and groups of links by area, each with an optional icon and count ([CMP-067]), and a button that collapses the navigation
3. Content area

## Variants

| Variant | Use |
|---|---|
| Header only | Products with one area. |
| Header and side navigation | Products with several areas. |
| Rail | A collapsed side navigation that shows icons only. Every item and group then has an icon. The label appears on hover and focus. A group in the rail opens the full navigation with the group open. The rail hides the counts, and the name of the link keeps them. |
| With user menu | The last header action: the initials of the signed in user open a menu with the name, a second line such as the role, and account actions. Sign out goes last, after a divider. |

## States

- Link enabled, hover, active, focus
- Side navigation expanded or collapsed
- Group open or closed. The group with the current page is open at first.
- Navigation menu open or closed, on small screens
- Header menu open

## Sizes

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Header background, side navigation background | `background` in the header zone, `layer-01` |
| Header text and icons | `text-primary`, `icon-primary` in the header zone |
| Navigation link hover, selected | `layer-hover-01`, `layer-selected-01` |
| Selected indicator | `border-interactive` |
| Label in the rail | `background-inverse`, `text-inverse` |
| Borders | `border-subtle-01` |
| Focus | `focus` |
| User initials | `background-brand`, `text-on-color` |
| Brand mark: square and bar | `background-brand`, `background-brand-accent` |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

The brand mark is a square in the brand color (`background-brand`) with a narrow gold bar, placed before the product name. It is decorative and hidden from screen readers; the product name names the link. A product that shows a client logo turns the mark off with `brandMark={false}` ([FND-003]).

The header is a theme zone ([FND-003]): it carries `data-dt-theme="g100"` whatever the page theme, so it stays dark in every theme and uses the ordinary tokens of that zone. Inverse tokens are not used, because they turn light in the Gray 90 and Gray 100 themes.

## Accessibility

- The header is a `header` element; the side navigation is a `nav` element with a name.
- A skip link moves focus to the main content.
- The user menu button is named "User menu, " followed by the user's name; the initials are hidden from screen readers. The menu is named by the name and the second line, and works as any menu ([CMP-023]).
- Below the `md` breakpoint the side navigation becomes a menu button with the visible label "Menu" above the content ([FND-004]). The rail is not used at this width.
- A group is a button with `aria-expanded`. Its closed links are hidden from everyone.

Keyboard:

| Key | Action |
|---|---|
| Ctrl+K, Cmd+K | Opens the command palette ([PAT-005]) |
| Tab | Moves through header actions and navigation links |
| Enter, Space | Opens or closes a group, the rail or the navigation menu |
| Esc | Closes an open header menu, or the navigation menu on small screens, and returns focus to its button |

Header action buttons are `control-size-lg` square, use `icon-primary`, and show `layer-hover-01` on hover and `layer-01` while their panel is open.

## Content

- Navigation labels are nouns for areas: "Contracts", "Reports".

## Related rules

- A client theme may change the header background only within the rules in [FND-003].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-015]: CMP-015-notification.md
[CMP-023]: CMP-023-menu.md
[CMP-037]: CMP-037-notification-panel.md
[CMP-067]: CMP-067-count-badge.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DEC-063]: ../01-governance/GOV-004-decision-log.md#dec-063-code-for-the-specified-variants-that-were-missing
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
