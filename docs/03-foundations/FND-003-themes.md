---
id: FND-003
title: Themes
version: 1.8.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [FND-001@1.5.3, FND-002@3.0.0]
related: [CMP-014, ENG-002, GOV-002, GOV-004, PAT-001, QA-001, QA-002]
---

# Themes

## Definition

A theme is a complete set of values for the semantic and component color tokens, held in `tokens/color/themes/<key>.json`. All themes use the same token names and roles ([FND-001]); the token check fails when a theme leaves a token out. DTrust ships four themes, named after their page background.

| Theme | Key | Type | `background` | `layer-01` | `layer-02` | `layer-03` |
|---|---|---|---|---|---|---|
| White | `white` | Light | white | gray-10 | white | gray-10 |
| Gray 10 | `g10` | Light | gray-10 | white | gray-10 | white |
| Gray 90 | `g90` | Dark | gray-90 | gray-80 | gray-70 | gray-60 |
| Gray 100 | `g100` | Dark | gray-100 | gray-90 | gray-80 | gray-70 |

White is the default theme. In every theme, `background-brand-accent` is `gold-50` with `text-on-brand-accent` (`gray-100`), and selected rows and items use the gray `layer-selected` and `background-selected` values of the theme ([FND-002], [GOV-004], [DEC-083]).

Three Gray 90 values were changed so that every contrast pairing in [FND-002] passes ([GOV-004], [DEC-014]):

| Token | First value | DTrust value | Pairing it fixes |
|---|---|---|---|
| `link-primary` | blue-40 | blue-30 | Links on `layer-02`: 3.32:1 to 4.59:1 |
| `link-primary-hover` | blue-30 | blue-20 | Keeps the hover state one grade lighter than the link |
| `border-strong-03` | gray-30 | gray-20 | Borders on `layer-03`: 2.94:1 to 3.81:1 |

## Value ranges

| Type | Enabled interface colors | Text and icons |
|---|---|---|
| Light | white to gray-20 | gray-100 to gray-60 |
| Dark | gray-100 to gray-70 | white to gray-50 |

## Zoning and inline theming

- Neutral gray shifts separate zones of a page, such as a side panel from the main content.
- Light themes avoid mid-tone grays for surfaces.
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
[DEC-014]: ../01-governance/GOV-004-decision-log.md#dec-014-gray-90-contrast-fixes
[DEC-083]: ../01-governance/GOV-004-decision-log.md#dec-083-gray-surfaces-and-blue-interaction-restored-gold-kept-as-the-accent
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-001]: FND-001-token-architecture.md
[FND-002]: FND-002-color-tokens.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
