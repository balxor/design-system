---
id: CMP-052
title: Page header
version: 1.0.3
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.38.0, CON-003@1.10.4, QA-001@1.6.1]
related: [CMP-010, CMP-011, CMP-012, CMP-014, CMP-018, CMP-023, CMP-027, CMP-053, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-001, QA-002, QA-003, REL-001]
---

# Page header

## Purpose

A page header stands at the top of the main area. It names the page or the object on it, says what it is for, and holds the actions that concern the whole page. The product header is part of the UI shell ([CMP-014]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-066]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-065]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Breadcrumb (optional, [CMP-012])
2. Title, with a status indicator or a tag (optional)
3. Description (optional)
4. Actions (optional)
5. Fields: one to four facts about the object (optional)
6. Navigation at the lower edge (optional)

## Variants

| Variant | Use |
|---|---|
| Page | A title, a description and actions. For overview and list pages. |
| Object | A breadcrumb, the name of the object with its status, and its fields. For detail pages. |
| With navigation | An anchor navigation ([CMP-053]) or a content switcher ([CMP-011]) at the lower edge. Tabs ([CMP-010]) stand below the page header, because they hold their own panels. |

## States

- Default. The controls inside have their own states.

## Sizes

One size. The actions move below the title when the width does not hold both, and the fields wrap.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Title and field values | `text-primary` |
| Description and field labels | `text-secondary` |
| Line under the navigation | `border-subtle-01` |
| Type | `heading-05`, `body-01`, `label-01`, `body-compact-01` |

## Accessibility

- The title is the only `h1` of the page ([QA-001]).
- The fields are a description list, so each value is read with its label.
- The reading order is the visual order: breadcrumb, title, status, description, actions, fields, navigation.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the breadcrumb, the actions and the navigation |

## Content

- The title names the page or the object, not the task: "Alerts", "host-sample-01".
- The description has one or two sentences. It is left out when the title says enough.

## Related rules

- At most one action is primary ([QA-003] [DQ-26]). More than three actions go in an overflow menu ([CMP-023]).
- The page templates in [PAT-001] use the page header in their header region.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-010]: CMP-010-tabs.md
[CMP-011]: CMP-011-content-switcher.md
[CMP-012]: CMP-012-breadcrumb.md
[CMP-014]: CMP-014-ui-shell.md
[CMP-023]: CMP-023-menu.md
[CMP-053]: CMP-053-anchor-navigation.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-065]: ../01-governance/GOV-004-decision-log.md#dec-065-six-components-for-page-structure-schedules-and-history
[DEC-066]: ../01-governance/GOV-004-decision-log.md#dec-066-the-page-structure-schedule-and-history-components-move-to-preview
[DQ-26]: ../04-quality/QA-003-design-quality-rules.md#dq-26
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
