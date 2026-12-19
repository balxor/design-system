---
id: CMP-013
title: Pagination
version: 1.4.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CON-003@1.10.1, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-017, CON-002, DOC-004, FND-003, GOV-004, QA-002, REL-001]
---

# Pagination

## Purpose

Pagination splits a long collection into pages and lets the user choose the page and the number of items per page.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-044. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The inventory in CMP-001 tracks the status.

## Anatomy

1. Items per page select
2. Item range, such as "1 to 25 of 240 items"
3. Page select
4. Previous and next buttons

## Variants

| Variant | Use |
|---|---|
| Default | For tables and lists. |
| Without items per page | When the page size is fixed. |

## States

- Enabled
- Hover
- Focus
- Disabled (first or last page)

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
| Bar background | `layer-01` |
| Borders | `border-subtle-01` |
| Text | `text-primary`, `text-secondary` |
| Buttons | `icon-primary`, `layer-hover-01` |
| Disabled | `icon-disabled` |
| Focus | `focus` |
| Type | `body-compact-01` |

## Accessibility

- A `nav` element named "Pagination".
- The previous and next buttons have accessible names.
- A page change is announced through a status region.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves between the selects and buttons |
| Enter, Space | Activates a button |

## Content

- Ranges use "to": "1 to 25 of 240 items" (DOC-004).

## Related rules

- Pagination sits below the data table it controls and has the same size (CMP-017).
