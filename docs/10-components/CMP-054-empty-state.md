---
id: CMP-054
title: Empty state and error page
version: 1.0.3
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-015, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, FND-007, GOV-004, PAT-004, PAT-007, QA-002, QA-003, REL-001]
---

# Empty state and error page

## Purpose

An empty state stands where content is missing. It says why the area is empty and what the user can do. An error page replaces a whole page that cannot be shown.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-066]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-065]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Icon (optional in an empty state)
2. Title
3. Text
4. One action, and at most one more
5. Reference for support (error page, optional)

## Variants

| Variant | Use |
|---|---|
| First use | Nothing has been added yet. The action adds the first item. |
| No results | A search or filter matches nothing. The text lists the applied filters and the action clears them ([PAT-007]). |
| Nothing to do | The list is empty because the work is done. No action is needed. |
| Error page: not found | The address leads to no page. |
| Error page: no access | The user is signed in but may not see the page. |
| Error page: failed | The page exists but could not be loaded. |
| Error page: maintenance | The product is closed for planned work. |

## States

- Default. The controls inside have their own states.

## Sizes

An empty state has the sizes `sm`, for a tile, a widget, a panel or a table, and `md`, for a section or a page. The error page has one size.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Icon | `icon-secondary` |
| Title | `text-primary` |
| Text | `text-secondary` |
| Type: empty state | `heading-compact-02`, `heading-03`, `body-compact-01`, `body-01` |
| Type: error page | `heading-05`, `body-01`, `helper-text-01`, `code-01` |

## Accessibility

- The title of an empty state is a heading at the level that fits the page. The title of an error page is its `h1`.
- The icon is decorative and hidden from assistive technology.
- An empty state does not announce itself. The collection announces the number of results after a search or filter ([PAT-007]).

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves to the actions |

## Content

- The title states the fact: "No alerts match the filters". It does not apologize or joke.
- The text gives the next step ([DOC-004]). Each kind of error page has a standard title and text, which the product replaces when it knows more, such as the end of the maintenance.
- An error page always offers a way on: a link to the home page, or "Try again".
- The text of "no access" does not confirm that a page with sensitive contents exists. A product that must hide this shows "not found".

## Related rules

- One icon of 32px at most ([FND-007], [QA-003] [DQ-17]). [PAT-004] describes empty states as part of onboarding.
- An error in one area of a page is an inline notification ([CMP-015]), not an error page.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-015]: CMP-015-notification.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-065]: ../01-governance/GOV-004-decision-log.md#dec-065-six-components-for-page-structure-schedules-and-history
[DEC-066]: ../01-governance/GOV-004-decision-log.md#dec-066-the-page-structure-schedule-and-history-components-move-to-preview
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DQ-17]: ../04-quality/QA-003-design-quality-rules.md#dq-17
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-007]: ../03-foundations/FND-007-icons.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
