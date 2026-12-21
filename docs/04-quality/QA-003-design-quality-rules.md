---
id: QA-003
title: Design quality rules
version: 2.3.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [FND-004@1.14.0, DS-002@1.2.1, GOV-002@1.1.1, QA-001@1.8.0, FND-001@1.5.3]
related: [DOC-004, FND-002, FND-003, FND-005, FND-006, GOV-004, PAT-001, PAT-004, QA-004]
---

# Design quality rules

## Purpose

These rules prevent default, decorative and unverified choices in DTrust interfaces. They apply to core assets, extension assets, documentation examples and product screens built with the system. They apply in the same way to work produced by a person and to work produced with a design or coding assistant.

The rules do not prescribe a visual style. The style comes from the tokens ([FND-001]) and from the product's design brief ([QA-004]). The rules require that every visible choice has a reason, works, and makes no claim that cannot be checked.

## Tiers

| Tier | Meaning | Result of a breach | Audit priority ([QA-004]) |
|---|---|---|---|
| Hard gate | Absolute requirement. | Fail. The work cannot be merged or released. | High |
| Purpose gate | A technique is allowed only with a written reason in the design specification. | Fail when the reason is missing. | Medium |
| Quality lock | Consistency requirement for the system and the product. | Must be fixed before Stable status; recorded as a finding before that. | Low |

## Hard gate

| ID | Rule |
|---|---|
| <a id="dq-01"></a>DQ-01 | No invented data. Numbers, statistics, metrics, names, testimonials, logos, certifications and performance claims in interfaces, stories and documentation are real and sourced, or marked as placeholders in the form `[data needed: description]`. |
| <a id="dq-02"></a>DQ-02 | No dead controls. Every button, link, menu item, form and filter performs its action. A control for a feature that does not exist yet is disabled and labeled with its status, or removed. |
| <a id="dq-03"></a>DQ-03 | Every navigation item leads to a real destination. |
| <a id="dq-04"></a>DQ-04 | Every view that shows data has a designed empty state, loading state and error state. Empty and error states name the cause and the next action the user can take. |
| <a id="dq-05"></a>DQ-05 | Contrast, keyboard access, visible focus, target size, semantics and reduced motion meet [QA-001] in every theme in [FND-003]. |
| <a id="dq-06"></a>DQ-06 | No horizontal overflow at any width from 320px up, and layouts follow the responsive rules in [FND-004]. |
| <a id="dq-07"></a>DQ-07 | Native elements for controls: a button for an action, a link for navigation. Every control has an accessible name, a pointer cursor and hover, active, focus and disabled states where they apply. |
| <a id="dq-08"></a>DQ-08 | Images and media declare their width and height. The largest image visible at page load is not lazy loaded. Third-party scripts do not block rendering. Performance claims are measured, never estimated. |
| <a id="dq-09"></a>DQ-09 | Brand assets, logos, avatars, product names and navigation structure are confirmed with the asset owner before they are created. Until then the work uses labeled placeholders. |
| <a id="dq-10"></a>DQ-10 | Work is verified before it is reported as done, with the evidence required in [QA-004]. |

## Purpose gate

Each technique below is allowed only when the design specification states, in one line, the purpose it serves for the user. "Looks modern" or "adds depth" is not a purpose.

| ID | Technique | Limit when allowed |
|---|---|---|
| <a id="dq-11"></a>DQ-11 | Gradients | Built from palette tokens ([FND-002]). No gradient on text that must be read. |
| <a id="dq-12"></a>DQ-12 | Background blur and translucent surfaces | At most two elements per screen. Text on them meets [QA-001] at the worst point. |
| <a id="dq-13"></a>DQ-13 | Shadows | Only to show elevation (overlay, menu, dialog). One shadow token per elevation level. |
| <a id="dq-14"></a>DQ-14 | Glow and highlight effects | At most two focal points per screen. |
| <a id="dq-15"></a>DQ-15 | Decorative icons, badges and status dots | An icon or badge marks a real meaning; a status dot marks a real state. No badge that repeats the heading. No arrow added to every button by default. |
| <a id="dq-16"></a>DQ-16 | Background patterns: grids, dots, lines | Only when they carry information, such as a canvas grid in an editor. |
| <a id="dq-17"></a>DQ-17 | Illustrations | Only when they show the product or explain a concept, such as what an empty view will contain or a step in onboarding ([PAT-004]). Real screenshots are preferred. One illustration per screen. Not on forms or data tables. |
| <a id="dq-18"></a>DQ-18 | Animation | Uses motion tokens ([FND-006]) and the motion level in the design brief ([QA-004]). Expressive motion is used only for the moments listed in [FND-006], at most one per screen. No endless loops except progress indicators. |
| <a id="dq-19"></a>DQ-19 | Emphasis type | The emphasis tokens in [FND-005], on overview templates only ([PAT-001]), with at most one group of key figures per screen. Not on transactional templates, forms or data tables. |
| <a id="dq-20"></a>DQ-20 | Typeface outside [FND-005] | Only by decision record ([GOV-004]). |
| <a id="dq-21"></a>DQ-21 | Dark theme as the only theme | Only when the product brief states why. A product that offers a theme switch builds and tests both themes fully. |

## Quality lock

| ID | Rule |
|---|---|
| <a id="dq-22"></a>DQ-22 | Every major choice of color, layout, type, spacing, card or icon has a one-line reason in the design specification. This rule governs the purpose gate and the design brief. |
| <a id="dq-23"></a>DQ-23 | Color use: the brand blue is the single interactive accent on a screen, and gray carries the surfaces, text and selected items. Gold marks the brand only in the places [FND-002] names, and never status. Support colors are used only to signal status, and tag colors only to categorize. Other hues need a reason under [DQ-22]. |
| <a id="dq-24"></a>DQ-24 | Corner radius comes from the radius tokens. The token set has a small number of values, and each component uses one. |
| <a id="dq-25"></a>DQ-25 | Screen composition follows the content. Repeated identical card grids, identical section rhythm across a page and boxes nested inside boxes are revised unless the content requires them. |
| <a id="dq-26"></a>DQ-26 | Each screen has one primary action. Settings that most users do not change are placed behind a disclosure, such as an accordion or an "Advanced settings" section, whose label says what it contains. Content that only some users need opens on request. |
| <a id="dq-27"></a>DQ-27 | Controls on a screen use the control size set for its screen type ([FND-004]). |
| <a id="dq-28"></a>DQ-28 | Data views are built around the decision the user has to make. Charts answer a stated question. Table columns come from the data the user needs, not from a template. |
| <a id="dq-29"></a>DQ-29 | Interface text follows [DOC-004]: specific action labels, no buzzwords, no inflated claims. |
| <a id="dq-30"></a>DQ-30 | A product does not copy the overall look of another company's product unless the product brief requires it. |

## Exceptions

An exception to a purpose gate or quality lock rule is recorded in the design specification with its reason and approved by the design lead (core). An exception to a hard gate rule is not possible; the rule must be met or the work is not released.

<!-- link targets: written by scripts/doctrace.py links -->

[DQ-22]: #dq-22
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[FND-006]: ../03-foundations/FND-006-motion.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[QA-001]: QA-001-accessibility-standard.md
[QA-004]: QA-004-design-brief-and-delivery-gate.md
