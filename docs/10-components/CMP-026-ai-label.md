---
id: CMP-026
title: AI label
version: 1.8.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CON-002, ENG-002, FND-003, GOV-004, PAT-003, QA-002, REL-001]
---

# AI label

## Purpose

The AI label marks content and controls produced by AI and opens an explanation of what the AI did and which sources it used. [PAT-003] defines when it appears.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label button with the text "AI"
2. Explanation popover: what the AI did, sources, AI notice, link to settings

## Variants

| Variant | Use |
|---|---|
| Default | Next to AI-generated content. |
| Inline | Inside a field or table cell whose value AI produced. |

## States

- Enabled
- Hover
- Focus
- Open

## Sizes

| Size | Value |
|---|---|
| sm | 24px |
| md | 32px |

Label heights.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Label border and text | `ai-border-strong`, `text-primary` |
| Aura on AI content | `ai-aura-start`, `ai-aura-end`, `ai-border-start`, `ai-border-end` |
| Explanation popover | `ai-popover-background`, `ai-drop-shadow` |
| AI skeleton | `ai-skeleton-background`, `ai-skeleton-element-background` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `label-01` |

## Accessibility

- The label is a button with the accessible name "AI explanation" and `aria-expanded`.
- The aura is decorative and carries no information on its own.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Opens the explanation |
| Esc | Closes it |

## Content

- The explanation states what the AI did, which sources it used and the AI notice ([PAT-003]).

## Related rules

- Transparency rules: [PAT-003].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
