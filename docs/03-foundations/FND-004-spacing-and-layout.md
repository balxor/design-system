---
id: FND-004
title: Spacing and layout
version: 1.14.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [FND-001@1.5.1]
related: [CMP-014, CMP-015, CMP-020, CMP-025, CMP-037, CMP-043, ENG-002, GOV-004, PAT-001, QA-001, QA-002, QA-003, QA-004, REL-001]
---

# Spacing and layout

## Spacing scale

The spacing scale is built on multiples of 2, 4 and 8. Values assume a 16px root size.

| Token | rem | px |
|---|---|---|
| `spacing-01` | 0.125 | 2 |
| `spacing-02` | 0.25 | 4 |
| `spacing-03` | 0.5 | 8 |
| `spacing-04` | 0.75 | 12 |
| `spacing-05` | 1 | 16 |
| `spacing-06` | 1.5 | 24 |
| `spacing-07` | 2 | 32 |
| `spacing-08` | 2.5 | 40 |
| `spacing-09` | 3 | 48 |
| `spacing-10` | 4 | 64 |
| `spacing-11` | 5 | 80 |
| `spacing-12` | 6 | 96 |
| `spacing-13` | 10 | 160 |

Spacing tokens apply to margin, padding and gap, inside components and between them. The only values allowed outside the scale are `auto`, `center` and the grid gutter. Spacing tokens are not responsive; a layout changes to a different token at a breakpoint.

## Grid

DTrust uses a 2x grid. The base unit is an 8px square. Column widths, row heights, box sizes, margins and padding are multiples of it.

| Breakpoint | Min width | Columns | Margin | Gutter |
|---|---|---|---|---|
| `sm` | 320px | 4 | 0 | 32px |
| `md` | 672px | 8 | 16px | 32px |
| `lg` | 1056px | 16 | 16px | 32px |
| `xlg` | 1312px | 16 | 16px | 32px |
| `max` | 1584px | 16 | 24px | 32px |

Box padding is 16px at every breakpoint. The gutter is the sum of the padding on both sides of a column boundary.

Fixed sizes for elements such as icons and avatars use the base unit scale: 8, 16, 24, 32, 48, 64, 80px. Supported aspect ratios: 1:1, 2:1, 2:3, 3:2, 4:3, 16:9.

## Control sizes

Buttons, fields, dropdowns, content switchers and table rows come in three heights on the base unit. Each screen type has one default size, so the same control has the same height on every screen of that type. The size names are independent of the breakpoint names above: a `sm` control can appear at any breakpoint.

| Size | Height | Default for screen type |
|---|---|---|
| `sm` | 32px | Dense data: data grids, tables with many rows, schedules, toolbars and filter bars |
| `md` | 40px | Work screens: forms, detail pages and dashboards in product applications |
| `lg` | 48px | Public-facing forms, sign-in, onboarding and layouts designed for touch input |

The heights are the tokens `control-size-sm`, `control-size-md` and `control-size-lg`. The design brief ([QA-004]) assigns a size to each of the product's screen types, and each page template states its default ([PAT-001]). A table may use a smaller row size than the other controls on its page when the user needs to see more rows. On layouts for touch input, every control meets the touch target size in [QA-001]; a `sm` control there gets a larger hit area or is replaced by `lg`.

## Page layout types

Every page uses one of three layout types. Page templates state which types they support ([PAT-001]).

| Type | Behavior | Use for |
|---|---|---|
| Edge to edge | No page margins. The content fills the viewport at every width. | Canvases, diagrams, schedules and pages with several panels or drawers. |
| Full width | Grid margins from the table above. The content grows with the viewport at every width. | Dense data: data grids, large tables, dashboards. |
| Fixed width | Grid margins from the table above until the content reaches 1312px (the `xlg` breakpoint). Above that, the content stays at 1312px and the margins grow. | Text-heavy pages and forms, where long lines reduce readability. |

The breakpoints and margins are the grid values above. Breakpoints are also tokens, `breakpoint-sm` to `breakpoint-max`. Layout types do not add breakpoints.

## Responsive rules

1. Layouts are designed for the smallest width first and extended upward.
2. Each screen is designed for at least three widths: `sm`, `md` and `lg`. The range from 672px to 1056px is designed and reviewed, not left to scale.
3. A layout changes where its content stops fitting, using the breakpoints above. Device names are not used as breakpoints.
4. No content causes horizontal scrolling of the page at any width from 320px up ([QA-003] [DQ-06]). Wide content such as tables and diagrams scrolls inside its own container.
5. Grid columns collapse at smaller widths. Fixed-width children inside a fluid container are not allowed.
6. Section heights use content height or dynamic viewport units (`dvh`), never `100vh`.
7. Padding and margins step down at least one spacing token at `sm`.
8. Navigation changes form at `sm`: a menu button with a visible or accessible label, and a bottom bar that reserves its own height and respects device safe areas.

## Layout widths

Fixed widths of shell parts and overlays come from width tokens, so they stay the same in every product.

| Token | Width | Use |
|---|---|---|
| `width-side-nav` | 256px | Side navigation of the UI shell ([CMP-014]) |
| `width-overlay-sm` | 320px | Small side panels, extra small modals ([CMP-020]), popovers with content, the notification panel ([CMP-037]), the AI explanation |
| `width-overlay-md` | 480px | Medium side panels, small modals |
| `width-overlay-lg` | 640px | Large side panels, medium modals and the command palette ([CMP-025]) |

The content width of the fixed width layout is the `breakpoint-xlg` token (1312px). CSS custom properties cannot be used in media queries, so a media query in CSS repeats the value of a breakpoint token. The style test in [QA-002] fails when a media query uses a value that is not a breakpoint token.

## Shape and elevation tokens

| Token | Value | Use |
|---|---|---|
| `radius-none` | 0 | Every control and surface: buttons, fields, dropdowns, checkboxes, content switchers, tags, notifications, cards, tiles, data tables, charts, panels, dialogs, popovers, menus and tooltips |
| `radius-sm` | 0 | Deprecated: use `radius-none`. Kept with the same value until the next major version ([REL-001]). |
| `radius-md` | 0 | Deprecated: use `radius-none`. Kept with the same value until the next major version ([REL-001]). |
| `radius-full` | 9999px | Shapes that are round by design: avatars, toggles, radio buttons, status dots and count badges |
| `border-width-01` | 1px | Dividers and subtle borders |
| `border-width-02` | 2px | Focus indicators and selected borders |
| `shadow-01` | 0 2px 6px, black at 30% | Menus, popovers and dropdowns |
| `shadow-02` | 0 8px 24px, black at 30% | Dialogs and side panels |

All controls and surfaces have square corners, so a page never mixes square and round corners. Shadows show elevation only ([QA-003] [DQ-13]). Values were set by [DEC-012] and changed to square corners by [DEC-040] and [DEC-041] in [GOV-004].

`radius-full` is not a rounded corner but a round shape. It stays on radio buttons and toggles so they cannot be mistaken for checkboxes and buttons, and on status dots and count badges.

## Code

The tokens package exports the spacing scale, the breakpoints, the control sizes and the layout widths. `@balxor/react` has no component for the page grid or for stacking elements. Products lay out a page with the utilities of the Tailwind CSS theme or with CSS that uses the tokens ([ENG-002]). Widgets on a dashboard use the dashboard grid ([CMP-043]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-014]: ../10-components/CMP-014-ui-shell.md
[CMP-020]: ../10-components/CMP-020-modal.md
[CMP-025]: ../10-components/CMP-025-command-palette.md
[CMP-037]: ../10-components/CMP-037-notification-panel.md
[CMP-043]: ../10-components/CMP-043-dashboard-grid.md
[DEC-012]: ../01-governance/GOV-004-decision-log.md#dec-012-corner-radius-fixed-width-limit-and-telemetry-retention
[DEC-040]: ../01-governance/GOV-004-decision-log.md#dec-040-one-corner-radius-for-controls-and-surfaces
[DEC-041]: ../01-governance/GOV-004-decision-log.md#dec-041-square-corners-for-all-controls-and-surfaces
[DQ-06]: ../04-quality/QA-003-design-quality-rules.md#dq-06
[DQ-13]: ../04-quality/QA-003-design-quality-rules.md#dq-13
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
