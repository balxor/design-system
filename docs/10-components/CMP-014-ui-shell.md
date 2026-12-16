---
id: CMP-014
title: UI shell
version: 2.9.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-16
depends_on: [CMP-001@2.32.0, CON-003@1.10.0, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.0, QA-001@1.6.0]
related: [CMP-015, CMP-023, CMP-037, CON-002, ENG-002, FND-003, GOV-004, PAT-005, QA-002, REL-001]
---

# UI shell

## Purpose

The UI shell is the frame of every DTrust product: a header across the top and, where the product has several areas, a side navigation.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@dtrust/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The header user menu is in Preview as `preview_HeaderUserMenu` (GOV-004, DEC-059). The inventory in CMP-001 tracks the status.

## Anatomy

1. Header: product name, global actions, command palette button, notification panel button (CMP-037), user menu
   A banner (CMP-015) sits below the header, across the full width, when one is shown.
2. Side navigation: links grouped by area, collapsible
3. Content area

## Variants

| Variant | Use |
|---|---|
| Header only | Products with one area. |
| Header and side navigation | Products with several areas. |
| Rail | A collapsed side navigation that shows icons only. |
| With user menu | The last header action: the initials of the signed in user open a menu with the name, a second line such as the role, and account actions. Sign out goes last, after a divider. |

## States

- Link enabled, hover, active, focus
- Side navigation expanded or collapsed
- Header menu open

## Sizes

One size. The component takes its height from its text and the spacing tokens (FND-004).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Header background, side navigation background | `background` in the header zone, `layer-01` |
| Header text and icons | `text-primary`, `icon-primary` in the header zone |
| Navigation link hover, selected | `layer-hover-01`, `layer-selected-01` |
| Selected indicator | `border-interactive` |
| Borders | `border-subtle-01` |
| Focus | `focus` |
| User initials | `background-brand`, `text-on-color` |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

The header is a theme zone (FND-003): it carries `data-dt-theme="g100"` whatever the page theme, so it stays dark in every theme and uses the ordinary tokens of that zone. Inverse tokens are not used, because they turn light in the Gray 90 and Gray 100 themes.

## Accessibility

- The header is a `header` element; the side navigation is a `nav` element with a name.
- A skip link moves focus to the main content.
- The user menu button is named "User menu, " followed by the user's name; the initials are hidden from screen readers. The menu is named by the name and the second line, and works as any menu (CMP-023).
- At the `sm` breakpoint the side navigation becomes a menu button with a label (FND-004).

Keyboard:

| Key | Action |
|---|---|
| Ctrl+K, Cmd+K | Opens the command palette (PAT-005) |
| Tab | Moves through header actions and navigation links |

Header action buttons are `control-size-lg` square, use `icon-primary`, and show `layer-hover-01` on hover and `layer-01` while their panel is open.
| Esc | Closes an open header menu |

## Content

- Navigation labels are nouns for areas: "Contracts", "Reports".

## Related rules

- A client theme may change the header background only within the rules in FND-003.
