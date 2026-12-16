---
id: CMP-026
title: AI label
version: 1.8.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-16
depends_on: [CMP-001@2.32.0, CON-003@1.10.0, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.0, QA-001@1.6.0]
related: [CON-002, ENG-002, FND-003, GOV-004, PAT-003, QA-002, REL-001]
---

# AI label

## Purpose

The AI label marks content and controls produced by AI and opens an explanation of what the AI did and which sources it used. PAT-003 defines when it appears.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@dtrust/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The inventory in CMP-001 tracks the status.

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

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Label border and text | `ai-border-strong`, `text-primary` |
| Aura on AI content | `ai-aura-start`, `ai-aura-end`, `ai-border-start`, `ai-border-end` |
| Explanation popover | `ai-popover-background`, `ai-drop-shadow` |
| AI skeleton | `ai-skeleton-background`, `ai-skeleton-element-background` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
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

- The explanation states what the AI did, which sources it used and the AI notice (PAT-003).

## Related rules

- Transparency rules: PAT-003.
