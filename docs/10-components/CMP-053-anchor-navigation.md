---
id: CMP-053
title: Anchor navigation
version: 1.0.4
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.7.0]
related: [CMP-010, CMP-014, CMP-052, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-001, PAT-006, QA-002, REL-001]
---

# Anchor navigation

## Purpose

An anchor navigation lists the sections of one long page and shows which one the user is reading. It is used for long forms and detail pages. Tabs ([CMP-010]) show one section at a time; the side navigation ([CMP-014]) moves between pages.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-066]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-065]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Links to sections
3. Line that marks the current section
4. Links to subsections, one level (vertical only, optional)
5. Error icon, directly after the link text (optional)

## Variants

| Variant | Use |
|---|---|
| Vertical | Beside the content, where it stays in view while the page scrolls. |
| Horizontal | Under a page header ([CMP-052]) or at the top of the content, for two to seven sections without subsections. |

## States

- Default
- Hover
- Focus
- Current
- With errors: the section holds fields that must be corrected

## Sizes

Links are 32px high in the vertical variant and 40px in the horizontal one (`control-size-sm`, `control-size-md`). A horizontal navigation that is wider than the page scrolls sideways and keeps the current link in view.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Link, current link | `text-secondary`, `text-primary` |
| Hover | `background-hover` |
| Line, current line | `border-subtle-01`, `border-interactive` |
| Error icon | `support-error` |
| Focus | `focus` |
| Type | `body-compact-01`, `heading-compact-01` |

## Accessibility

- The navigation is a `nav` region named by its label.
- Each entry is a link to the `id` of its section. The current one has `aria-current="location"`.
- A section counts as current when its top has passed the upper quarter of the window. The last section is current at the end of the page. A section that the user chose stays current until the user scrolls.
- The error text is part of the link name, such as "Notifications, 2 errors".

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the links |
| Enter | Goes to the section |

## Content

- The link has the same words as the heading of its section.
- The label is "On this page" unless the page has a better name for its sections.

## Related rules

- The product places the navigation and makes it sticky. Sections get a scroll margin when a sticky header would cover their heading.
- Below the `md` breakpoint a vertical navigation stands above the content ([FND-004]).
- Long forms with errors also show the error summary in [PAT-006].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-010]: CMP-010-tabs.md
[CMP-014]: CMP-014-ui-shell.md
[CMP-052]: CMP-052-page-header.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-065]: ../01-governance/GOV-004-decision-log.md#dec-065-six-components-for-page-structure-schedules-and-history
[DEC-066]: ../01-governance/GOV-004-decision-log.md#dec-066-the-page-structure-schedule-and-history-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
