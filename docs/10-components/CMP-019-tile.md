---
id: CMP-019
title: Tile
version: 1.9.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-16
depends_on: [CMP-001@2.32.0, CON-003@1.10.0, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.0, QA-001@1.6.0]
related: [CON-002, ENG-002, FND-003, GOV-004, PAT-001, QA-002, QA-003, REL-001]
---

# Tile

## Purpose

A tile is a container that groups related content, such as a summary figure on a dashboard. A tile can be clickable, selectable or expandable.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@dtrust/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The inventory in CMP-001 tracks the status.

## Anatomy

1. Container
2. Title
3. Content
4. Action or link (optional)

## Variants

| Variant | Use |
|---|---|
| Base | Static content. |
| Clickable | The whole tile is one link. |
| Selectable | The tile works as a checkbox or radio button. |
| Expandable | Shows more content on request. |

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
| Background, hover, selected | `layer-01`, `layer-hover-01`, `layer-selected-01` |
| Selected border, tile border | `border-interactive`, `border-tile-01` |
| Text | `text-primary`, `text-secondary` |
| Key figure | `figure-01`, `figure-02` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `heading-compact-01`, `body-01` |

## Accessibility

- A clickable tile is a link; a selectable tile is a checkbox or radio input.
- A tile that is interactive as a whole contains no other interactive element.

Keyboard:

| Key | Action |
|---|---|
| Enter | Opens a clickable tile |
| Space | Selects a selectable tile |

## Content

- A key figure always has a text label (FND-005).
- When a figure cannot be shown, the tile says so in body text, such as "Not available", instead of a figure or a symbol.

## Related rules

- Summary tiles on overview templates may use emphasis type (QA-003 DQ-19, PAT-001).
