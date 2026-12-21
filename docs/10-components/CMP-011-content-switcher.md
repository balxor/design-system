---
id: CMP-011
title: Content switcher
version: 2.8.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.1.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CON-002, ENG-002, FND-001, FND-003, GOV-004, QA-002, REL-001]
---

# Content switcher

## Purpose

A content switcher changes how the same content is shown, such as a list and a card view, or switches between two to five related sets.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The icon variant was added to the component in Preview with [GOV-004] [DEC-063]. The inventory in [CMP-001] tracks the status.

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

Heights are control sizes ([FND-004]). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Segment background, hover, selected | `content-switcher-background`, `content-switcher-background-hover`, `content-switcher-selected` |
| Divider | `border-strong-01` |
| Label, selected label | `text-secondary`, `text-primary` |
| Icon, selected icon | `icon-secondary`, `icon-primary` |
| Tooltip | `background-inverse`, `text-inverse` |
| Disabled | `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `body-compact-01` |

The `content-switcher-*` tokens are component tokens ([FND-001]) in `tokens/components/content-switcher.json`. Only this component uses them.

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

- Inner corners stay square where segments meet ([FND-004]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-063]: ../01-governance/GOV-004-decision-log.md#dec-063-code-for-the-specified-variants-that-were-missing
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
