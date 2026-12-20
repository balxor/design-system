---
id: CMP-024
title: Accordion
version: 1.4.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1, FND-006@1.4.4]
related: [CON-002, FND-003, GOV-004, QA-002, QA-003, REL-001]
---

# Accordion

## Purpose

An accordion shows section headings and opens each section on request. It keeps long forms and settings pages short, and holds settings that most users do not change ([QA-003] [DQ-26]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-046]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Heading button with chevron
2. Panel
3. Divider

## Variants

| Variant | Use |
|---|---|
| Default | Chevron at the end of the heading. |
| Flush | Without side padding, inside other containers. |

## States

- Collapsed
- Expanded
- Hover
- Focus
- Disabled

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens. Heading heights.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Heading hover | `layer-hover-01` |
| Dividers | `border-subtle-01` |
| Text and chevron | `text-primary`, `icon-primary` |
| Disabled | `text-disabled` |
| Focus | `focus` |
| Motion | `duration-fast-02`, `easing-standard-productive` |
| Type | `body-compact-01`, `body-01` |

## Accessibility

- Each heading is a button inside a heading element, with `aria-expanded` and `aria-controls`.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Opens or closes the section |
| Tab | Moves to the next heading or into an open panel |

## Content

- The heading says what the section contains: "Advanced settings: renewal rules and approval chain".

## Related rules

- Progressive disclosure follows [QA-003] [DQ-26].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-046]: ../01-governance/GOV-004-decision-log.md#dec-046-six-supporting-components-move-to-preview
[DQ-26]: ../04-quality/QA-003-design-quality-rules.md#dq-26
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
