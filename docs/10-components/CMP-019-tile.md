---
id: CMP-019
title: Tile
version: 1.10.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.1.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CMP-006, CMP-007, CON-002, ENG-002, FND-003, GOV-004, PAT-001, QA-002, QA-003, REL-001]
---

# Tile

## Purpose

A tile is a container that groups related content, such as a summary figure on a dashboard. A tile can be clickable, selectable or expandable.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The clickable, selectable and expandable variants are in Preview as `preview_ClickableTile`, `preview_TileGroup` and `preview_ExpandableTile` ([GOV-004], [DEC-064]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Container
2. Title
3. Content
4. Action or link (optional)

## Variants

| Variant | Use |
|---|---|
| Base | Static content. |
| Clickable | The whole tile is one link, with an arrow at its end. |
| Selectable | The tile works as a checkbox or radio button, and shows its mark. Selectable tiles stand in a group with a legend (`TileGroup`): radio buttons for one choice, checkboxes for several. |
| Expandable | The title opens more content below the content that is always visible. |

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
| Background, hover, selected | `layer-01`, `layer-hover-01`, `layer-selected-01` |
| Selected border, tile border | `border-interactive`, `border-tile-01` |
| Text | `text-primary`, `text-secondary` |
| Arrow, chevron and selection mark | `icon-primary`, `icon-inverse` |
| Disabled | `text-disabled`, `icon-disabled` |
| Key figure | `figure-01`, `figure-02` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `heading-compact-01`, `body-01` |

## Accessibility

- A clickable tile is a link; a selectable tile is a checkbox or radio input, named by its title and described by its text.
- The title of an expandable tile is a button with `aria-expanded` inside the heading. The rest of the tile is not a control, so it may hold links.
- A tile that is interactive as a whole contains no other interactive element.

Keyboard:

| Key | Action |
|---|---|
| Enter | Opens a clickable tile |
| Space | Selects a selectable tile |
| Arrow keys | Move between tiles that work as radio buttons |
| Enter, Space | Open or close an expandable tile from its title |

## Content

- A key figure always has a text label ([FND-005]).
- When a figure cannot be shown, the tile says so in body text, such as "Not available", instead of a figure or a symbol.

## Related rules

- Summary tiles on overview templates may use emphasis type ([QA-003] [DQ-19], [PAT-001]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-064]: ../01-governance/GOV-004-decision-log.md#dec-064-the-specified-variants-move-to-preview-and-version-030
[DQ-19]: ../04-quality/QA-003-design-quality-rules.md#dq-19
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
