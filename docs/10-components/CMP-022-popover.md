---
id: CMP-022
title: Popover, tooltip and toggletip
version: 1.7.8
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.0.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CON-002, FND-003, GOV-004, PAT-004, PAT-008, PAT-011, QA-002, REL-001]
---

# Popover, tooltip and toggletip

## Purpose

These components show short content next to the element it belongs to. A tooltip names or describes a control on hover and focus. A toggletip shows an explanation when the user selects an information icon. A popover holds richer content or controls.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-044]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Trigger: a button with a label, or for a popover in a toolbar an icon button whose label is its name and tooltip
2. Container with caret
3. Content
4. Action (popover and toggletip only)

## Variants

| Variant | Use |
|---|---|
| Tooltip | A name or a one-line description. No interactive content. |
| Toggletip | An explanation with an optional link. Opens on click. |
| Popover | Content or controls, such as a filter form. |

## States

- Closed
- Open

## Sizes

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Tooltip container and text | `background-inverse`, `text-inverse` |
| Popover and toggletip container | `layer-01` |
| Shadow | `shadow-01` |
| Text | `text-primary`, `text-secondary` |
| Link inside a toggletip | `link-primary` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `body-compact-01`, `helper-text-01` |

## Accessibility

- A tooltip is linked to its trigger with `aria-describedby`, or gives the trigger its name with `aria-labelledby`.
- Tooltips appear on hover and on focus and stay while the pointer is over them ([QA-001]).
- A toggletip trigger is a button with `aria-expanded`.

Keyboard:

| Key | Action |
|---|---|
| Esc | Closes the tooltip, toggletip or popover |
| Enter, Space | Opens a toggletip or popover |

## Content

- A tooltip is one short phrase. A toggletip is at most three sentences.

## Related rules

- Onboarding explanations use toggletips ([PAT-004]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-044]: ../01-governance/GOV-004-decision-log.md#dec-044-seven-overlay-and-navigation-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
