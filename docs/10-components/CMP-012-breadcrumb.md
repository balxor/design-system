---
id: CMP-012
title: Breadcrumb
version: 1.4.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@3.0.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.8.0]
related: [CMP-052, CON-002, FND-003, GOV-004, PAT-001, QA-002, REL-001]
---

# Breadcrumb

## Purpose

A breadcrumb shows where the current page sits in the product hierarchy and links to each level above it.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-044]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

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

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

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

- Detail templates show a breadcrumb in the page header ([CMP-052], [PAT-001]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-052]: CMP-052-page-header.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-044]: ../01-governance/GOV-004-decision-log.md#dec-044-seven-overlay-and-navigation-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
