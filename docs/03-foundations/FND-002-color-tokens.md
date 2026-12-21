---
id: FND-002
title: Color tokens
version: 2.2.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [FND-001@1.5.2, QA-001@1.7.0]
related: [CMP-014, CMP-015, CMP-017, CMP-018, CMP-027, CMP-060, FND-003, FND-007, FND-008, GOV-004, PAT-003, QA-002]
---

# Color tokens

## Palette

The primitive palette has one ramp per hue, each with ten grades from 10 (lightest) to 100 (darkest) and a hover value for each grade, plus white and black. Primitive names use the hue and the grade: `purple.70`, `purple.70-hover`, `neutral.10`. DTrust hues: neutral, gray, cool gray, warm gray, purple, gold, blue, cyan, teal, green, yellow, orange, red, magenta.

The palette values for every hue are set in [GOV-004], [DEC-079].

## Brand colors

DTrust has two brand colors: Purple 70 (#663091) and Gold 50 (#cfb63b). Purple is the interactive color. Gold is the accent. The neutral ramp, a gray with a slight purple tint, carries the backgrounds, layers, borders and text.

| Primitive token | Value |
|---|---|
| `neutral-10` | #f5f4f6 |
| `neutral-20` | #e6e3e8 |
| `neutral-30` | #cfcad3 |
| `neutral-40` | #b3acb9 |
| `neutral-50` | #978f9e |
| `neutral-60` | #7b7283 |
| `neutral-70` | #625969 |
| `neutral-80` | #4b4351 |
| `neutral-90` | #342e38 |
| `neutral-100` | #1f1b22 |

| Primitive token | Value |
|---|---|
| `purple-10` | #f5f0fa |
| `purple-20` | #e7d9f2 |
| `purple-30` | #d1b6e7 |
| `purple-40` | #b78cd9 |
| `purple-50` | #9c62cb |
| `purple-60` | #813db8 |
| `purple-70` | #663091 |
| `purple-80` | #4e256f |
| `purple-90` | #36194d |
| `purple-100` | #200f2e |

| Primitive token | Value |
|---|---|
| `gold-10` | #fbf9ef |
| `gold-20` | #f5f0d6 |
| `gold-30` | #ece2b1 |
| `gold-40` | #e1d184 |
| `gold-50` | #cfb63b |
| `gold-60` | #c5ac30 |
| `gold-70` | #9c8826 |
| `gold-80` | #77681d |
| `gold-90` | #524714 |
| `gold-100` | #312b0c |

In the White theme, `background-brand`, `interactive`, `border-interactive`, `focus`, `icon-interactive` and `button-primary` map to `purple-70`, and `link-primary` maps to `purple-60`. `background-brand-accent` maps to `gold-50` in every theme, with `text-on-brand-accent` (`neutral-100`) for text on it. [FND-003] sets the values for the other themes. Product interfaces express the brand through these semantic tokens, not by referencing the primitives directly ([FND-001]).

## Color proportions

| Colors | Share of a screen | Use |
|---|---|---|
| Neutral | About 80% | Backgrounds, layers, borders, text and secondary buttons |
| Purple | About 12% | Every interactive element: primary buttons, links, focus, selected items |
| Status | About 5% | Severity and status messages ([CMP-027], [CMP-015]) |
| Gold | About 3% | Brand accent only: the bar of the brand mark in the header ([CMP-014]), the highlight tag for a new or featured item ([CMP-018]), the star of a pinned table row ([CMP-017]) and the initials of a featured person ([CMP-060]) |

Rules for the brand colors:

- Purple is used for what the user can act on, and not for decoration.
- Gold 50 reaches 2.0:1 on white. On light surfaces it is used only as a fill with `text-on-brand-accent`, or as the fill of an icon with a Gold 80 outline, and never as text or an outline icon. On dark surfaces it may be text or an icon: it reaches 8.4:1 on `neutral-100`.
- Gold is never a status color, a button or a link. Medium severity is yellow (`support-caution-minor`), and gold is not placed next to a severity indicator.
- A status color always comes with a label or an icon ([QA-001]).

## Semantic groups

| Group | Use | Tokens |
|---|---|---|
| Background | Page background and its interaction states | `background`, `background-hover`, `background-active`, `background-selected`, `background-selected-hover`, `background-inverse`, `background-inverse-hover`, `background-brand`, `background-brand-accent` |
| Layer | Containers stacked on the background | `layer-01..03`, `layer-hover-01..03`, `layer-active-01..03`, `layer-selected-01..03`, `layer-selected-hover-01..03`, `layer-selected-inverse`, `layer-selected-disabled`, `layer-background-01..03` |
| Layer accent | Tertiary background paired with a layer | `layer-accent-01..03`, `layer-accent-hover-01..03`, `layer-accent-active-01..03` |
| Field | Form input backgrounds | `field-01..03`, `field-hover-01..03` |
| Border | Dividers, input borders, selection borders | `border-subtle-00..03`, `border-subtle-selected-01..03`, `border-strong-01..03`, `border-tile-01..03`, `border-interactive`, `border-inverse`, `border-disabled` |
| Text | All text | `text-primary`, `text-secondary`, `text-placeholder`, `text-helper`, `text-error`, `text-on-color`, `text-on-color-disabled`, `text-on-brand-accent`, `text-inverse`, `text-disabled` |
| Link | Hyperlinks | `link-primary`, `link-primary-hover`, `link-secondary`, `link-visited`, `link-inverse`, `link-inverse-hover`, `link-inverse-active`, `link-inverse-visited` |
| Icon | Icons | `icon-primary`, `icon-secondary`, `icon-interactive`, `icon-on-color`, `icon-on-color-disabled`, `icon-on-warning` (the mark of the warning icon, on `support-warning`, [FND-007]), `icon-inverse`, `icon-disabled` |
| Support | Status messages | `support-error`, `support-success`, `support-warning`, `support-info`, each with an `-inverse` variant; `support-caution-minor`, `support-caution-major`, `support-caution-undefined` |
| Focus | Focus indicators | `focus`, `focus-inset`, `focus-inverse` |
| Miscellaneous | Shared roles | `interactive`, `highlight` (selected item), `toggle-off`, `overlay`, `skeleton-element`, `skeleton-background` |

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
| Hover | Half a grade from the base value: lighter for bases from black to grade 70, darker for bases from grade 60 to white. Primary and tertiary buttons on `purple-70` darken one full grade instead, to `purple-80`, so their text stays above 4.5:1. |
| Active | Two full grades from the base: lighter for grades 100 to 70, darker for grades 60 to 10. Buttons on `purple-70` darken to `purple-90`. |
| Selected | One full grade from the base. |
| Focus | 2px border in `focus`; `focus-inset` adds a contrasting inner border. Focus must reach 3:1 against adjacent colors. |
| Disabled | Neutral ramp only. Exempt from contrast requirements ([QA-001]). |

## AI tokens

AI features use the AI token group (`ai-aura-start`, `ai-aura-end`, `ai-border-start`, `ai-border-end`, `ai-border-strong`, `ai-popover-background`, `ai-skeleton-background` and related tokens) together with the AI label component. These tokens are used only on AI-generated content and AI controls ([PAT-003]).

## Color in data visualization

Charts use the `data-viz-categorical`, `data-viz-sequential`, `data-viz-diverging` and `data-viz-alert` token groups. Their values, the rules for choosing a group and the status color rules for charts are in [FND-008].

## Contrast pairings

Text, icon, border and focus tokens have declared pairings with the background and layer tokens they sit on, in `tokens/color/pairings.json`. Text pairings need 4.5:1; icons, borders and focus indicators need 3:1. Every pairing is tested in every theme by the token check in CI ([QA-002]). A value change that fails a pairing is rejected.

A pairing that fails with the current values is allowed only when it is listed as an exception in the same file and in the [QA-001] exception register. No exception is listed: every pairing passes in every theme.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-014]: ../10-components/CMP-014-ui-shell.md
[CMP-015]: ../10-components/CMP-015-notification.md
[CMP-017]: ../10-components/CMP-017-data-table.md
[CMP-018]: ../10-components/CMP-018-tag.md
[CMP-027]: ../10-components/CMP-027-status-indicator.md
[CMP-060]: ../10-components/CMP-060-avatar-and-person.md
[DEC-079]: ../01-governance/GOV-004-decision-log.md#dec-079-dtrust-brand-palette
[FND-001]: FND-001-token-architecture.md
[FND-003]: FND-003-themes.md
[FND-007]: FND-007-icons.md
[FND-008]: FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
