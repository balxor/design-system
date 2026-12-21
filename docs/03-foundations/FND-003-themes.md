---
id: FND-003
title: Themes
version: 1.7.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [FND-001@1.5.2, FND-002@2.2.0]
related: [CMP-014, ENG-002, GOV-002, GOV-004, PAT-001, QA-001, QA-002]
---

# Themes

## Definition

A theme is a complete set of values for the semantic and component color tokens, held in `tokens/color/themes/<key>.json`. All themes use the same token names and roles ([FND-001]); the token check fails when a theme leaves a token out. DTrust ships four themes, named after their page background.

| Theme | Key | Type | `background` | `layer-01` | `layer-02` | `layer-03` |
|---|---|---|---|---|---|---|
| White | `white` | Light | white | neutral-10 | white | neutral-10 |
| Gray 10 | `g10` | Light | neutral-10 | white | neutral-10 | white |
| Gray 90 | `g90` | Dark | neutral-90 | neutral-80 | neutral-70 | neutral-60 |
| Gray 100 | `g100` | Dark | neutral-100 | neutral-90 | neutral-80 | neutral-70 |

White is the default theme. The theme names refer to the grade of the page background on the neutral ramp ([FND-002]).

## Brand colors per theme

| Role | Tokens | Light themes | Gray 90 | Gray 100 |
|---|---|---|---|---|
| Interactive, focus | `interactive`, `border-interactive`, `focus` | purple-70 | purple-30 | purple-40 |
| Primary button | `button-primary`, `-hover`, `-active` | purple-70, purple-80, purple-90 | purple-60, purple-60-hover, purple-80 | purple-60, purple-60-hover, purple-80 |
| Secondary button | `button-secondary` | neutral-80 | neutral-60 | neutral-60 |
| Link | `link-primary`, `link-primary-hover` | purple-60, purple-70 | purple-20, purple-10 | purple-30, purple-20 |
| Visited link | `link-visited` | magenta-70 | magenta-20 | magenta-30 |
| Selected item | `highlight` | purple-20 | purple-90 | purple-90 |
| Brand background | `background-brand` | purple-70 | purple-60 | purple-60 |
| Brand accent | `background-brand-accent`, `text-on-brand-accent` | gold-50, neutral-100 | gold-50, neutral-100 | gold-50, neutral-100 |

The Gray 90 layers are lighter than those of Gray 100, so some Gray 90 text and interactive values are one or two grades lighter than in Gray 100. With these values every contrast pairing in [FND-002] passes ([GOV-004], [DEC-079]):

| Token | Gray 90 value | Pairing it meets |
|---|---|---|
| `text-primary` | white | Text on `layer-03` (neutral-60): 4.59:1 |
| `text-secondary`, `text-helper` | neutral-20 | Text on `layer-02` (neutral-70): 5.24:1 |
| `text-error` | red-20 | Text on `layer-02`: 5.07:1 |
| `link-primary` | purple-20 | Links on `layer-02`: 4.95:1 |
| `focus` | purple-30 | Focus on `layer-02`: 3.67:1 |
| `support-info` | blue-40 | Status icons on `layer-01` (neutral-80): 4.02:1 |

## Value ranges

| Type | Enabled interface colors | Text and icons |
|---|---|---|
| Light | white to neutral-20 | neutral-100 to neutral-70 |
| Dark | neutral-100 to neutral-60 | white to neutral-30 |

## Zoning and inline theming

- Shifts on the neutral ramp separate zones of a page, such as a side panel from the main content.
- Light themes avoid mid-tone neutrals for surfaces.
- Dark themes do not use a surface darker than the page background, except for high-contrast elements.
- High-contrast elements such as tooltips use the `-inverse` tokens.
- A region can use a different theme from the page. For example, the product header uses Gray 100 on a White theme page ([CMP-014]). In code, the attribute `data-dt-theme="g100"` on an element sets the theme for its subtree; White applies when no attribute is set.

## Theme selection in products

Products choose one light theme and one dark theme. When a product supports system preference, it applies the chosen light theme for a light system setting and the chosen dark theme for a dark one.

## Custom themes

A product extension may override token values for its own product only through the theme configuration in the tokens package, which is not built yet ([ENG-002]). Overrides must pass every contrast pairing in [FND-002] and [QA-001]. A new theme for all products requires a decision under [GOV-002], and the accessibility specialist can veto it.

## Client branding

The administration of client brands is not built yet ([ENG-002]). These rules apply when it is.

When a DTrust product is deployed for several client organizations, an administrator of each organization can apply that organization's brand. Branding is limited so that every task area keeps the tested contrast and usability.

| Option | Content |
|---|---|
| Default | The DTrust theme with no client brand. |
| Predefined | A theme built from one hue ramp of the DTrust palette ([FND-002]), chosen by the administrator. Applies to all products of that organization. |
| Custom | The administrator enters a primary brand color and an optional accent color. The system generates a ten-grade ramp from the primary color, adjusted so that each grade meets the same contrast steps as the DTrust ramps. The exact color entered may not appear in the ramp if it does not meet a contrast step. |

Brand color may appear only in these areas: the product header, the logo area, the page header of templates ([PAT-001]) except dashboards, the step indicator of the guided process template, in-app navigation background and welcome page imagery. The accent color may appear only on section markers. Forms, tables, data visualization, status colors, focus indicators and text keep the DTrust tokens. A client logo replaces the DTrust logo in the header.

Branding is applied at runtime by changing token values for the brand areas only. It does not change token names. Every generated ramp is checked against the contrast pairings in [FND-002] before it is saved; a ramp that fails is rejected with the failing pair shown to the administrator.

## Testing

Visual regression tests run in the themes listed in [QA-002]. Contrast pairings are tested in all four themes.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-014]: ../10-components/CMP-014-ui-shell.md
[DEC-079]: ../01-governance/GOV-004-decision-log.md#dec-079-dtrust-brand-palette
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-001]: FND-001-token-architecture.md
[FND-002]: FND-002-color-tokens.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
