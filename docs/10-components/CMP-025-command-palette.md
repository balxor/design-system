---
id: CMP-025
title: Command palette
version: 1.10.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CON-002, DOC-004, ENG-002, FND-003, GOV-004, PAT-003, PAT-005, QA-002, REL-001]
---

# Command palette

## Purpose

The command palette is a dialog with a search field and grouped results, used to find actions, pages and records. [PAT-005] defines its behavior; this specification defines the component.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The variant with AI requests was added to the component in Preview with [GOV-004] [DEC-063]. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Overlay
2. Container
3. Search field with magnifier icon
4. Result groups with headings
5. Result: name, location or type, shortcut
6. Status line with the result count and key hints

## Variants

| Variant | Use |
|---|---|
| Default | Actions, pages, records and recent items. |
| With AI requests | Adds an "Ask" result that passes the text to the AI feature ([PAT-003]). It appears only when nothing else matches ([PAT-005]), and is marked "AI". |

## States

- Open with an empty field (recent items)
- Open with results
- No results
- Result focused

## Sizes

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Overlay | `overlay` |
| Container | `layer-01` |
| Shadow | `shadow-02` |
| Result hover, selected | `layer-hover-01`, `layer-selected-01` |
| Selected result marker | `border-interactive` |
| Text | `text-primary`, `text-secondary` |
| Group headings and status line | `text-helper` |
| Borders | `border-subtle-01` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type: field, results, headings | `body-02`, `body-compact-01`, `label-01` |

## Accessibility

- A dialog that contains a combobox, following the WAI-ARIA combobox pattern ([PAT-005]).
- The result count is announced through a status region.

Keyboard:

| Key | Action |
|---|---|
| Ctrl+K, Cmd+K | Opens the palette |
| Up, Down | Moves through results |
| Enter | Runs the selected result |
| Esc | Closes the palette and returns focus |

## Content

- Results use the same labels as the buttons and menu items for the same actions ([DOC-004]).

## Related rules

- Behavior and shortcuts: [PAT-005].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-063]: ../01-governance/GOV-004-decision-log.md#dec-063-code-for-the-specified-variants-that-were-missing
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
