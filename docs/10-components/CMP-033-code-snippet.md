---
id: CMP-033
title: Code snippet
version: 1.4.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.41.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-022, CON-002, DOC-004, FND-003, GOV-004, QA-002, REL-001]
---

# Code snippet

## Purpose

A code snippet shows code, commands, logs or configuration in monospace, with a copy button, so the user can read it and copy it without errors.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-046]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Code area
2. Copy button, with a "Copied" confirmation in a tooltip ([CMP-022])
3. Show more and show less button, for long multi-line snippets

## Variants

| Variant | Use |
|---|---|
| Inline | A short value inside a sentence, such as a key or a file name. The whole snippet is the copy button. |
| Single line | One command. Scrolls sideways when longer than the container. |
| Multi line | Several lines, such as a configuration or a log extract. Shows 15 lines, then Show more. |

## States

- Default
- Hover and focus on the copy button
- Copied: the tooltip confirms for two seconds
- Expanded and collapsed, for multi line
- Disabled

## Sizes

One size.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Background | `layer-01`, `layer-02` |
| Code text | `text-primary` |
| Copy button | `icon-primary`, `layer-hover-01` |
| Disabled | `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `code-01`, `code-02` |

## Accessibility

- The code area is a region with a name, such as "Install command", and scrolls with the keyboard.
- The copy button has the accessible name "Copy to clipboard", and the confirmation is announced.
- Secrets such as keys and tokens are never shown in a snippet; the product shows a masked value instead.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves to the code area and the copy button |
| Enter, Space | Copies the code, or expands and collapses the snippet |
| Arrow keys | Scroll the code area when it has focus |

## Content

- Commands are complete and run as shown. Placeholders use angle brackets: "kubectl get pods -n <namespace>".

## Related rules

- Copied text has no line numbers, prompts or trailing spaces.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-022]: CMP-022-popover.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-046]: ../01-governance/GOV-004-decision-log.md#dec-046-six-supporting-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
