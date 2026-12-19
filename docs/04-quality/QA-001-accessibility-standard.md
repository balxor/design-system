---
id: QA-001
title: Accessibility standard
version: 1.6.1
status: approved
owner: Accessibility Specialist
last_reviewed: 2026-12-20
depends_on: [DS-002@1.2.1, GOV-002@1.1.1]
related: [CON-003, FND-002, FND-003, FND-006, FND-008, GOV-003, GOV-004, PAT-004, QA-002, REL-003]
---

# Accessibility standard

## Standard

Every Stable asset in the DTrust Design System conforms to WCAG 2.2 Level AA. DTrust sets WCAG 2.2 AA as its baseline because WCAG 2.2 is the current W3C recommendation and includes the 2.1 criteria. Products that sell into a market with a specific legal standard add its requirements in their own acceptance criteria. The baseline also covers the Revised Section 508 standard and EN 301 549 where their requirements are equivalent to WCAG 2.2.

## Contrast modes

Contrast comes from the standard themes ([FND-003]), which meet the ratios in this document. DTrust does not provide a separate high contrast theme and does not commit to a dedicated design for operating system high contrast or forced colors modes. Components use native elements and give interactive controls a visible boundary, so they can remain operable when such a mode is on. These modes are not part of the test plan ([QA-002]). The decision is recorded in [GOV-004] [DEC-010].

## Conformance reporting

- The accessibility specialist publishes an accessibility conformance report (ACR) for each major version of the component packages, based on the WCAG 2.2 AA criteria. Product teams list it as a dependency in their own product reports.
- Every known exception is recorded in an exception register: the component, the criterion, the reason, the workaround offered to users and the issue that tracks the fix. Exceptions appear in the ACR. A color contrast exception is also listed in `tokens/color/pairings.json`, so the token check accepts it and reports it on every run ([FND-002]).
- Interoperability problems with a specific screen reader or browser are logged with the vendor's issue number when one exists.

### Exception register

| Asset | Criterion | Reason | Workaround for users | Tracking |
|---|---|---|---|---|
| Chart colors `data-viz-categorical-01`, `03`, `09` and `13`, Gray 90 theme, on `layer-01` ([FND-008]) | 1.4.11 Non-text contrast | The Gray 90 categorical palette reaches 2.3:1 on `layer-01`, against 3:1 required. | Each series has a direct label or a legend entry, values are in the tooltip, and the chart offers a data table view. | [GOV-004] [DEC-033] |

## Requirements for assets

| Area | Requirement |
|---|---|
| Text contrast | 4.5:1 for text below 24px (or below 18.66px bold); 3:1 for larger text. |
| Non-text contrast | 3:1 for interactive element boundaries, icons that carry meaning and focus indicators. |
| Disabled states | Exempt from contrast requirements. Must be announced as disabled. |
| Keyboard | Every function is operable by keyboard. Focus order follows the visual order. No keyboard trap. |
| Focus | Focus is always visible and uses the `focus` token ([FND-002]). |
| Focus return | When a dialog, menu, popover or side panel closes, focus returns to the control that opened it. If that control no longer exists, focus moves to the next logical element. |
| Semantics | Native HTML elements first. ARIA only where no native element exists, following the WAI-ARIA Authoring Practices pattern for that widget. |
| Names | Every interactive element has an accessible name. Icon-only controls require a label property. |
| Reflow | Content works at 320px width and at 200% zoom without loss of function. Text enlarged to 200% through browser or system settings is not cut off or overlapped. |
| Motion | Respects reduced motion settings ([FND-006]). |
| Target size | Interactive targets are at least 24 by 24 CSS pixels. On layouts for touch input, targets are at least 44 by 44 CSS pixels with space between adjacent targets. |
| Color alone | Information, state and feedback are never shown by color alone; a text label, icon or pattern carries the same meaning. |
| Text on images | Text placed on an image or gradient meets the text contrast requirement at the lowest-contrast point behind it. |
| Hover | Content or actions available on hover are also available on focus and on tap. |
| Status messages | Announced to assistive technology without moving focus. Loading and progress indicators follow [PAT-004]. |

## Verification

| Method | When | Responsible |
|---|---|---|
| Automated accessibility tests in a real browser on the default state, advanced states and keyboard flows | Every pull request ([QA-002]) | CI |
| Contrast pairing tests for every theme | Every change to token values ([FND-002]) | CI |
| Manual keyboard test | Promotion to Preview and to Stable | Accessibility specialist |
| Screen reader test with JAWS and NVDA on Windows and VoiceOver on macOS and iOS | Promotion to Stable, and any change to interaction | Accessibility specialist |
| Design review of focus order and annotations | Design specification sign-off ([CON-003]) | Accessibility specialist |

Active release lines are tested against the accessibility ruleset current at release time. Versions in Maintenance ([REL-003]) are not retested against new rulesets.

## Defect severity

| Severity | Definition | Priority ([GOV-003]) |
|---|---|---|
| Blocker | A user of assistive technology cannot complete a task. | P0 |
| Major | A task is possible only with significant effort or a workaround. | P1 |
| Minor | A WCAG failure that does not block a task. | P2 |

## Responsibility split

The design system guarantees that each asset is accessible on its own. Product teams remain responsible for page structure, content, the combination of assets and product-specific flows.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[DEC-010]: ../01-governance/GOV-004-decision-log.md#dec-010-wait-onboarding-ai-review-and-ai-evaluation
[DEC-033]: ../01-governance/GOV-004-decision-log.md#dec-033-data-visualization-foundation-and-chart-tokens
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-006]: ../03-foundations/FND-006-motion.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[QA-002]: QA-002-testing-strategy.md
[REL-003]: ../06-release/REL-003-support-lifecycle.md
