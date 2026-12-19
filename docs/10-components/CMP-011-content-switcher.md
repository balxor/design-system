---
id: CMP-011
title: Content switcher
version: 2.8.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.35.0, CON-003@1.10.3, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CON-002, ENG-002, FND-001, FND-003, GOV-004, QA-002, REL-001]
---

# Content switcher

## Purpose

A content switcher changes how the same content is shown, such as a list and a card view, or switches between two to five related sets.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The icon variant was added to the component in Preview with GOV-004 DEC-063. The inventory in CMP-001 tracks the status.

## Anatomy

1. Container
2. Segments, each with a label or an icon
3. Selected segment

## Variants

| Variant | Use |
|---|---|
| Text | Segments with labels. |
| Icon | Segments with icons. The label of a segment is its accessible name and its tooltip. |

## States

- Enabled
- Hover
- Selected
- Focus
- Disabled

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes (FND-004). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Segment background, hover, selected | `content-switcher-background`, `content-switcher-background-hover`, `content-switcher-selected` |
| Divider | `border-strong-01` |
| Label, selected label | `text-secondary`, `text-primary` |
| Icon, selected icon | `icon-secondary`, `icon-primary` |
| Tooltip | `background-inverse`, `text-inverse` |
| Disabled | `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `body-compact-01` |

The `content-switcher-*` tokens are component tokens (FND-001) in `tokens/components/content-switcher.json`. Only this component uses them.

## Accessibility

- Follows the WAI-ARIA tabs pattern when it switches panels. When it changes a view, it is a group of buttons with `aria-pressed`.

Keyboard:

| Key | Action |
|---|---|
| Left, Right | Moves between segments |
| Enter, Space | Selects the segment |

## Content

- All segments have the same kind of label: all text or all icons.

## Related rules

- Inner corners stay square where segments meet (FND-004).
