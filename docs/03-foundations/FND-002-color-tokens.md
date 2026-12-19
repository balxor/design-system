---
id: FND-002
title: Color tokens
version: 1.8.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [FND-001@1.5.1, QA-001@1.6.1]
related: [FND-003, FND-007, FND-008, GOV-004, PAT-003, QA-002]
---

# Color tokens

## Palette

The primitive palette has one ramp per hue, each with ten grades from 10 (lightest) to 100 (darkest) and a hover value for each grade, plus white and black. Primitive names use the hue and the grade: `blue.60`, `blue.60-hover`, `cool-gray.10`. DTrust hues: gray, cool gray, warm gray, blue, cyan, teal, green, yellow, orange, red, magenta, purple.

The palette values for every hue are set in [GOV-004], [DEC-003].

## Brand color

Blue is the DTrust brand color. The brand ramp is the blue ramp:

| Primitive token | Value |
|---|---|
| `blue-10` | #edf5ff |
| `blue-20` | #d0e2ff |
| `blue-30` | #a6c8ff |
| `blue-40` | #78a9ff |
| `blue-50` | #4589ff |
| `blue-60` | #0f62fe |
| `blue-70` | #0043ce |
| `blue-80` | #002d9c |
| `blue-90` | #001d6c |
| `blue-100` | #001141 |

In the White theme, `background-brand`, `interactive`, `border-interactive`, `focus`, `link-primary` and `button-primary` map to `blue-60`. [FND-003] sets the values for the other themes. Product interfaces express the brand through these semantic tokens, not by referencing the blue primitives directly ([FND-001]).

## Semantic groups

| Group | Use | Tokens |
|---|---|---|
| Background | Page background and its interaction states | `background`, `background-hover`, `background-active`, `background-selected`, `background-selected-hover`, `background-inverse`, `background-inverse-hover`, `background-brand` |
| Layer | Containers stacked on the background | `layer-01..03`, `layer-hover-01..03`, `layer-active-01..03`, `layer-selected-01..03`, `layer-selected-hover-01..03`, `layer-selected-inverse`, `layer-selected-disabled`, `layer-background-01..03` |
| Layer accent | Tertiary background paired with a layer | `layer-accent-01..03`, `layer-accent-hover-01..03`, `layer-accent-active-01..03` |
| Field | Form input backgrounds | `field-01..03`, `field-hover-01..03` |
| Border | Dividers, input borders, selection borders | `border-subtle-00..03`, `border-subtle-selected-01..03`, `border-strong-01..03`, `border-tile-01..03`, `border-interactive`, `border-inverse`, `border-disabled` |
| Text | All text | `text-primary`, `text-secondary`, `text-placeholder`, `text-helper`, `text-error`, `text-on-color`, `text-on-color-disabled`, `text-inverse`, `text-disabled` |
| Link | Hyperlinks | `link-primary`, `link-primary-hover`, `link-secondary`, `link-visited`, `link-inverse`, `link-inverse-hover`, `link-inverse-active`, `link-inverse-visited` |
| Icon | Icons | `icon-primary`, `icon-secondary`, `icon-interactive`, `icon-on-color`, `icon-on-color-disabled`, `icon-on-warning` (the mark of the warning icon, on `support-warning`, [FND-007]), `icon-inverse`, `icon-disabled` |
| Support | Status messages | `support-error`, `support-success`, `support-warning`, `support-info`, each with an `-inverse` variant; `support-caution-minor`, `support-caution-major`, `support-caution-undefined` |
| Focus | Focus indicators | `focus`, `focus-inset`, `focus-inverse` |
| Miscellaneous | Shared roles | `interactive`, `highlight`, `toggle-off`, `overlay`, `skeleton-element`, `skeleton-background` |

Token names state the role, not the color, so that one name holds in every theme.

## Layering model

Interfaces stack containers on the page background. Each layer level has its own token set, so a component placed on a layer keeps enough contrast with what is beneath it.

| Level | Token | Sits on |
|---|---|---|
| 0 | `background` | Page |
| 1 | `layer-01`, `field-02`, `border-subtle-01` | `background` |
| 2 | `layer-02`, `field-03`, `border-subtle-02` | `layer-01` |
| 3 | `layer-03`, `border-subtle-03` | `layer-02` |

In light themes, layers alternate between two neutral values. In dark themes, each layer is one grade lighter than the one beneath it. [FND-003] lists the values per theme.

Contextual tokens (`layer-background-01..03` and the code equivalents set by a layer wrapper) let one component use the same token name at any depth. The layer wrapper in code sets the current level; the component reads it.

## Interaction state rules

These rules apply when a new state token is defined.

| State | Rule |
|---|---|
| Hover | Half a grade from the base value: lighter for bases from black to grade 70, darker for bases from grade 60 to white. |
| Active | Two full grades from the base: lighter for grades 100 to 70, darker for grades 60 to 10. |
| Selected | One full grade from the base. |
| Focus | 2px border in `focus`; `focus-inset` adds a contrasting inner border. Focus must reach 3:1 against adjacent colors. |
| Disabled | Gray family only. Exempt from contrast requirements ([QA-001]). |

## AI tokens

AI features use the AI token group (`ai-aura-start`, `ai-aura-end`, `ai-border-start`, `ai-border-end`, `ai-border-strong`, `ai-popover-background`, `ai-skeleton-background` and related tokens) together with the AI label component. These tokens are used only on AI-generated content and AI controls ([PAT-003]).

## Color in data visualization

Charts use the `data-viz-categorical`, `data-viz-sequential`, `data-viz-diverging` and `data-viz-alert` token groups. Their values, the rules for choosing a group and the status color rules for charts are in [FND-008].

## Contrast pairings

Text, icon, border and focus tokens have declared pairings with the background and layer tokens they sit on, in `tokens/color/pairings.json`. Text pairings need 4.5:1; icons, borders and focus indicators need 3:1. Every pairing is tested in every theme by the token check in CI ([QA-002]). A value change that fails a pairing is rejected.

A pairing that fails with the current values is allowed only when it is listed as an exception in the same file and in the [QA-001] exception register. Four exceptions are listed, all for chart colors in the Gray 90 theme ([FND-008]).

<!-- link targets: written by scripts/doctrace.py links -->

[DEC-003]: ../01-governance/GOV-004-decision-log.md#dec-003-brand-color
[FND-001]: FND-001-token-architecture.md
[FND-003]: FND-003-themes.md
[FND-007]: FND-007-icons.md
[FND-008]: FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
