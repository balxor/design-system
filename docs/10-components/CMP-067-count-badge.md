---
id: CMP-067
title: Count badge
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.6.1]
related: [CMP-010, CMP-014, CMP-015, CMP-018, CMP-027, CON-002, CON-004, DOC-004, FND-002, FND-003, FND-004, FND-005, GOV-004, PAT-009, QA-002, REL-001]
---

# Count badge

## Purpose

A count badge shows how many items a place holds, such as the open alerts behind a tab or a navigation link. A word as a label is a tag ([CMP-018]), and a state is a status indicator ([CMP-027]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Number on a filled shape

## Variants

| Variant | Use |
|---|---|
| Neutral | Default. For any count. |
| Alert | Red. Only for items that need action now, such as critical alerts. At most one on a page. |
| In a tab or a link | Set with `count` and `countLabel` on a tab ([CMP-010]) or a navigation item ([CMP-014]). |

## States

- Count
- Count above the maximum: "99+"
- Zero: hidden, unless the product asks to show it

## Sizes

One size, 16px high. The width follows the number.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Neutral | `layer-selected-inverse`, `text-inverse` |
| Alert | `button-danger-primary`, `text-on-color` |
| Type | `label-01` |

## Accessibility

- The exact number is read, also when the badge shows "99+", followed by what it counts: "1,204 open alerts" ([QA-001]).
- In a tab or a link, the count is part of the name of the control: "Open, 24 alerts".
- A change of the count is not announced by the badge. New critical alerts are announced by a notification ([CMP-015], [PAT-009]).

Keyboard:

| Key | Action |
|---|---|
| None | The badge is text and takes no focus |

## Content

- The label says what is counted, in the plural: "open alerts".

## Related rules

- A count helps the user to choose where to go. It is left out where every place has one and none matters.
- The count matches the list behind it. When the list is filtered, the count follows the filter.
- The badge of the notification button in the header is part of the UI shell ([CMP-014]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-010]: CMP-010-tabs.md
[CMP-014]: CMP-014-ui-shell.md
[CMP-015]: CMP-015-notification.md
[CMP-018]: CMP-018-tag.md
[CMP-027]: CMP-027-status-indicator.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-009]: ../09-patterns/PAT-009-notifications.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
