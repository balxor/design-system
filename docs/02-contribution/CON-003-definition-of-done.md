---
id: CON-003
title: Definition of done
version: 1.10.4
status: approved
owner: Design System Core Team
last_reviewed: 2026-12-20
depends_on: [QA-003@2.3.0, QA-004@2.1.4, DOC-004@1.4.1, ENG-002@1.22.0, CON-002@1.5.1, FND-001@1.5.3, QA-001@1.8.0, QA-002@1.17.1, DOC-001@2.0.0, ENG-001@1.10.0]
related: [CMP-001, FND-002, FND-003, FND-004, FND-005, FND-006, GOV-004, PAT-001, PAT-002, PAT-003, PAT-004, PAT-005, PAT-010, REL-004]
---

# Definition of done

An asset is done when it has Stable status ([CON-002]) and every item below is complete. Preview assets do not need to meet the code and testing items; they must meet them before promotion to Stable.

The checklist is copied into the pull request that promotes an asset to Stable. Each item is checked by the role in the last column.

## Design specification

The design specification of a core component is its CMP document, with the sections listed in [CMP-001].

| Item | Checked by |
|---|---|
| Uses only color tokens defined in [FND-002]. No untokenized colors. | Design lead (core) |
| Uses only type tokens defined in [FND-005]. | Design lead (core) |
| Annotates spacing and alignment with spacing tokens from [FND-004]. | Design lead (core) |
| Shows every configuration: control sizes ([FND-004]), variants, optional parts. | Design lead (core) |
| Shows every interaction state: hover, focus, selected, disabled, read-only, error, warning, where they apply. | Design lead (core) |
| Defines behavior for responsiveness, overflow and reflow, expansion and scrolling. | Design lead (core) |
| Annotates the focus order, keyboard interaction and shortcuts ([PAT-005]), accessible names for screen readers, heading levels and where focus returns when a temporary surface closes ([QA-001]). | Accessibility specialist |
| Text colors meet 4.5:1 contrast; interactive non-text elements meet 3:1 ([QA-001]). Disabled states are exempt. | Accessibility specialist |
| Motion uses tokens from [FND-006]. Emphasis type and expressive motion appear only where [FND-005] and [FND-006] allow them ([QA-003]). | Design lead (core) |
| Empty, loading and error states are designed for every view that shows data ([QA-003] [DQ-04]). Loading states state the expected duration and use the indicator for it ([PAT-004]). | Design lead (core) |
| Every technique under the purpose gate has its reason recorded, and every major choice has a one-line reason ([QA-003]). | Design lead (core) |
| Corner radius and elevation use the shape tokens in [FND-004]. | Design lead (core) |

## Code

| Item | Checked by |
|---|---|
| Implements every specified interaction and state. Matches the specification in all four themes ([FND-003]). | Core engineer |
| Contains no hard-coded colors, spacing, type or motion values. All values come from tokens ([FND-001]). | Core engineer |
| All user-visible strings are configurable through properties for translation. | Core engineer |
| Works on viewports from about 320px wide to the largest breakpoint ([FND-004]). | Core engineer |
| Has a default story and a playground story in Storybook ([ENG-001]). | Core engineer |
| Has a typed public interface; every property is typed and documented. The interface is exported. | Core engineer |
| Follows the API principles: end user first, interoperability, deprecate before removal, composition, developer experience. | Engineering lead (core) |
| Provides a codemod when consumers must change their code ([REL-004]). | Core engineer |

## Testing

| Item | Checked by |
|---|---|
| Unit tests cover at least 80% of functions, lines and statements ([QA-002]). | Core engineer |
| Visual regression test on at least the default story, in every theme required by [QA-002]. | Core engineer |
| Automated accessibility test on the default state, advanced states and keyboard navigation ([QA-002]). | Accessibility specialist |
| Manual screen reader test with JAWS, NVDA and VoiceOver ([QA-001]). | Accessibility specialist |

## Design review

| Item | Checked by |
|---|---|
| The built component matches the design specification in Storybook, in all four themes and every size ([ENG-001]). | Design lead (core) |
| The component uses tokens only; the style test finds no raw values ([QA-002]). | Design lead (core) |

## Patterns and templates

| Item | Checked by |
|---|---|
| A page template has a complete template specification ([PAT-001]), including its roles, control size, save model and saved views ([PAT-002]), and keyboard section ([PAT-005]). | Design lead (core) |
| AI features follow [PAT-003]. | Design lead (core) |

## Delivery gate

| Item | Checked by |
|---|---|
| A full delivery gate report passes, with the required evidence ([QA-004]). | Design lead (core) and core engineer |
| Stories and examples use no invented data ([QA-003] [DQ-01]). | Core engineer |
| Interface text, documentation and code comments meet [DOC-004]. | Product manager (core) |

## Documentation

| Item | Checked by |
|---|---|
| Usage, style, code and accessibility pages exist on the documentation site. | Product manager (core) |
| Status in the component status table is set to Stable ([CON-002]). | Product manager (core) |
| Every changed repository document has a bumped version and current pins ([DOC-001]). | CI |

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[CON-002]: CON-002-asset-lifecycle.md
[DOC-001]: ../07-documentation/DOC-001-documentation-standard.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DQ-01]: ../04-quality/QA-003-design-quality-rules.md#dq-01
[DQ-04]: ../04-quality/QA-003-design-quality-rules.md#dq-04
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[FND-006]: ../03-foundations/FND-006-motion.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-004]: ../06-release/REL-004-deprecation-and-migration.md
