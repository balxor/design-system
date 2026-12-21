---
id: FND-005
title: Typography
version: 1.6.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [FND-001@1.5.2, QA-001@1.7.0]
related: [ENG-002, FND-004, GOV-004, PAT-001, QA-003, QA-004]
---

# Typography

## Typefaces

DTrust uses one sans-serif family for interface text and one monospace family for code. DTrust uses IBM Plex Sans for interface text and IBM Plex Mono for code ([GOV-004], [DEC-004]). Both are licensed under the SIL Open Font License, which allows use, bundling and self-hosting in DTrust products. `@balxor/styles` delivers the font files for the three weights of IBM Plex Sans and the regular weight of IBM Plex Mono, so products self-host them without a separate font service ([ENG-002]).

## Type sets

There are two type sets.

- Productive: for task-focused product screens. Base size 14px. Tokens end in `-01`, plus the unsuffixed `heading-03` to `heading-07`. Sizes are fixed.
- Expressive: for content-heavy and editorial screens. Base size 16px. Tokens end in `-02` or start with `fluid-`. Fluid tokens change size between breakpoints and must not be used inside fixed-size containers.

On product screens, large text uses regular and light weights. Weight 600 at large sizes is used only through the emphasis tokens below, so that the most important information on an overview page is found first.

| Token | Use |
|---|---|
| `figure-01`, `figure-02` | Key figures in summary tiles and score summaries, such as the number of contracts awaiting signature. A figure always has a text label. |
| `fluid-heading-06` | The page title of an overview template ([PAT-001]) in a product whose design brief sets energy level 2 or higher ([QA-004]). |

Emphasis tokens are not used on transactional templates, forms or data tables. [QA-003] [DQ-19] sets the limits per screen.

## Tokens

Values are size / line height / weight / letter spacing.

| Token | Set | Value |
|---|---|---|
| `code-01` | Productive | 12 / 16 / 400 / 0.32px |
| `code-02` | Expressive | 14 / 20 / 400 / 0.32px |
| `label-01` | Productive | 12 / 16 / 400 / 0.32px |
| `label-02` | Expressive | 14 / 18 / 400 / 0.16px |
| `helper-text-01` | Productive | 12 / 16 / 400 / 0.32px |
| `helper-text-02` | Expressive | 14 / 18 / 400 / 0.16px |
| `legal-01` | Productive | 12 / 16 / 400 / 0.32px |
| `legal-02` | Expressive | 14 / 18 / 400 / 0.16px |
| `body-compact-01` | Productive | 14 / 18 / 400 / 0.16px |
| `body-compact-02` | Expressive | 16 / 22 / 400 / 0 |
| `body-01` | Productive | 14 / 20 / 400 / 0.16px |
| `body-02` | Expressive | 16 / 24 / 400 / 0 |
| `heading-compact-01` | Productive | 14 / 18 / 600 / 0.16px |
| `heading-compact-02` | Expressive | 16 / 22 / 600 / 0 |
| `heading-01` | Productive | 14 / 20 / 600 / 0.16px |
| `heading-02` | Expressive | 16 / 24 / 600 / 0 |
| `heading-03` | Productive | 20 / 28 / 400 / 0 |
| `heading-04` | Productive | 28 / 36 / 400 / 0 |
| `heading-05` | Productive | 32 / 40 / 400 / 0 |
| `heading-06` | Productive | 42 / 50 / 300 / 0 |
| `heading-07` | Productive | 54 / 64 / 300 / 0 |
| `fluid-heading-03` | Expressive | 20 / 28 / 400 / 0 at `sm` |
| `fluid-heading-04` | Expressive | 28 / 36 / 400 / 0 at `sm` |
| `fluid-heading-05` | Expressive | 32 / 40 / 400 / 0 at `sm` |
| `fluid-heading-06` | Expressive | 32 / 40 / 600 / 0 at `sm` |
| `fluid-display-01` | Expressive | 42 / 50 / 300 / 0 at `sm` |
| `fluid-display-02` | Expressive | 42 / 50 / 600 / 0 at `sm` |
| `fluid-display-03` | Expressive | 42 / 50 / 300 / 0 at `sm` |
| `fluid-display-04` | Expressive | 42 / 50 / 300 / 0 at `sm` |
| `figure-01` | Productive | 28 / 36 / 600 / 0 |
| `figure-02` | Productive | 42 / 50 / 600 / 0 |

Fluid tokens grow at larger breakpoints ([FND-004]). For example, `fluid-heading-06` is 32px at `sm`, 42px at `lg` and 60px at `max`. The values for each breakpoint are in `tokens/type.json`.

The token source also defines the font families, `font-family-sans` (IBM Plex Sans) and `font-family-mono` (IBM Plex Mono), and the weights `font-weight-light` (300), `font-weight-regular` (400) and `font-weight-semibold` (600). Every type token refers to them.

## Rules

- Text styles in components and products use type tokens only.
- Text sizes are set in rem so that browser zoom and user font settings apply ([QA-001]).
- Text below 24px needs 4.5:1 contrast against its background; text at 24px and above needs 3:1 ([QA-001]).

<!-- link targets: written by scripts/doctrace.py links -->

[DEC-004]: ../01-governance/GOV-004-decision-log.md#dec-004-typeface
[DQ-19]: ../04-quality/QA-003-design-quality-rules.md#dq-19
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-004]: FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
