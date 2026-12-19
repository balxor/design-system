---
id: CMP-012
title: Breadcrumb
version: 1.4.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.36.0, CON-003@1.10.3, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-052, CON-002, FND-003, GOV-004, PAT-001, QA-002, REL-001]
---

# Breadcrumb

## Purpose

A breadcrumb shows where the current page sits in the product hierarchy and links to each level above it.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-044. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The inventory in CMP-001 tracks the status.

## Anatomy

1. Links to parent pages
2. Separator
3. Current page (optional, not a link)
4. Overflow menu when the path is long

## Variants

| Variant | Use |
|---|---|
| Default | All levels shown. |
| With overflow | Middle levels collapse into a menu. |

## States

- Enabled
- Hover
- Focus

## Sizes

One size. The component takes its height from its text and the spacing tokens (FND-004).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Links | `link-primary`, `link-primary-hover` |
| Separator and current page | `text-primary` |
| Focus | `focus` |
| Type | `body-compact-01` |

## Accessibility

- A `nav` element named "Breadcrumb" contains an ordered list.
- The current page has `aria-current="page"`.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves between links |
| Enter | Follows the link |

## Content

- Each level uses the page title of its destination.

## Related rules

- Detail templates show a breadcrumb in the page header (CMP-052, PAT-001).
