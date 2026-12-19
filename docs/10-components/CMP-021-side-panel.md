---
id: CMP-021
title: Side panel
version: 1.7.6
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.37.0, CON-003@1.10.3, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0, FND-006@1.4.3]
related: [CMP-020, CMP-055, CON-002, FND-003, GOV-004, PAT-001, PAT-002, PAT-008, QA-002, REL-001]
---

# Side panel

## Purpose

A side panel opens from the right edge of the screen to show details or a short form while the page stays visible. The drawer templates in PAT-001 use it.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-044. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The inventory in CMP-001 tracks the status.

## Anatomy

1. Container attached to the right edge
2. Header: title, optional subtitle, close button
3. Body, which scrolls on its own
4. Footer with actions (optional)

## Variants

| Variant | Use |
|---|---|
| Overlay | Covers part of the page, with an overlay on narrow screens. |
| Push | Moves the page content aside on wide screens. |

## States

- Open
- Closed

## Sizes

| Size | Value |
|---|---|
| sm | 320px |
| md | 480px |
| lg | 640px |

Panel widths.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Container | `layer-01` |
| Shadow | `shadow-02` |
| Border | `border-subtle-01` |
| Text | `text-primary`, `text-secondary` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Motion: open, close | `duration-moderate-02`, `easing-entrance-productive`, `easing-exit-productive` |
| Type | `heading-03`, `body-01` |

## Accessibility

- A panel that blocks the page follows the dialog pattern, as in CMP-020.
- A push panel is a `complementary` region with a name, and focus moves into it when it opens.
- Focus returns to the opener when the panel closes (QA-001).

Keyboard:

| Key | Action |
|---|---|
| Esc | Closes the panel |
| Tab | Moves through controls in the panel |

## Content

- The title names the object or the task: "Contract details", "Edit owner".

## Related rules

- Wide details, such as a table, go in a bottom drawer (CMP-055).
- Corners on the screen edge stay square (FND-004). Unsaved changes follow PAT-002.
