---
id: DS-001
title: System overview
version: 1.13.1
status: approved
owner: Design System Core Team
last_reviewed: 2026-12-20
root: true
depends_on: []
related: [CMP-001, CON-001, CON-002, CON-003, CON-004, DOC-001, DOC-002, DOC-003, DOC-004, DS-002, ENG-001, ENG-002, ENG-003, FND-001, FND-002, FND-003, FND-004, FND-005, FND-006, FND-007, FND-008, GLO-001, GOV-001, GOV-002, GOV-003, GOV-004, PAT-001, PAT-002, PAT-003, PAT-004, PAT-005, PAT-006, PAT-007, PAT-008, PAT-009, PAT-010, PAT-011, QA-001, QA-002, QA-003, QA-004, REL-001, REL-002, REL-003, REL-004]
---

# System overview

## Purpose

The DTrust Design System is the shared set of rules, design assets, code packages and documentation that DTrust product teams use to build user interfaces. This document defines what the system contains, who it serves and how its parts relate. Every other document in this repository depends on it, directly or transitively.

DTrust is a foundation that several layers extend, not a single library: one core maintained by a dedicated team, with extension layers maintained by product groups and the wider community.

## Scope

The system covers how interface work is specified, built, verified, released and supported. It covers:

- Foundations: design tokens for color, spacing, layout, typography and motion, and the themes that apply them.
- Components: reusable interface parts delivered as a specification and as a React code package.
- Patterns: documented combinations of components that solve a recurring task.
- Page templates: complete page structures for recurring user goals.
- Guidance: usage, style, code and accessibility documentation for each asset.
- Process: governance, contribution, lifecycle, testing, versioning, release and support.

The system does not cover product-specific screens, marketing collateral or brand strategy. Product teams own those and build them with system assets.

## System layers

| Layer | Content | Maintained by | Defined in |
|---|---|---|---|
| Core | Foundations, stable components, patterns, guidance, code packages | Design System Core Team | [GOV-001] |
| Product extensions | Components and patterns specific to one DTrust product domain, built on Core | Extension maintainers in product groups | [GOV-001] |
| Labs | Experimental and incubating assets that have not met the definition of done | Asset contributors | [CON-004] |

Assets move between layers only through the lifecycle in [CON-002].

## Consumers

- Product designers use the component specifications, the components in Storybook and the guidance.
- Front-end engineers consume the code packages and the token packages.
- Product managers and quality engineers use the lifecycle status, release notes and support policy to plan adoption and upgrades.

## Document map

| Area | Documents |
|---|---|
| System | DS-001 System overview, [DS-002] Principles |
| Governance | [GOV-001] Operating model, [GOV-002] Governance and decision rights, [GOV-003] Support and intake, [GOV-004] Decision log |
| Contribution | [CON-001] Contribution model, [CON-002] Asset lifecycle, [CON-003] Definition of done, [CON-004] Labs |
| Foundations | [FND-001] Token architecture, [FND-002] Color tokens, [FND-003] Themes, [FND-004] Spacing and layout, [FND-005] Typography, [FND-006] Motion, [FND-007] Icons, [FND-008] Data visualization |
| Quality | [QA-001] Accessibility standard, [QA-002] Testing strategy, [QA-003] Design quality rules, [QA-004] Design brief and delivery gate |
| Engineering | [ENG-001] Design-to-code workflow, [ENG-002] Package architecture, [ENG-003] Coding agent guidance |
| Release | [REL-001] Versioning and stability, [REL-002] Release process, [REL-003] Support lifecycle, [REL-004] Deprecation and migration |
| Documentation | [DOC-001] Documentation standard, [DOC-002] Traceability matrix, [DOC-003] Change impact procedure, [DOC-004] Writing standard |
| Components | [CMP-001] Component inventory, which lists one specification per component |
| Patterns | [PAT-001] Page templates, [PAT-002] Save and collection patterns, [PAT-003] AI interaction patterns, [PAT-004] Wait and onboarding patterns, [PAT-005] Command palette and keyboard shortcuts, [PAT-006] Forms, [PAT-007] Filtering, [PAT-008] Dialogs, [PAT-009] Notifications, [PAT-010] Disabled and read-only states, [PAT-011] Overflow content |
| Reference | [GLO-001] Glossary |

[DOC-002] lists every link between these documents. The links are generated from front matter by `scripts/doctrace.py`.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[CON-001]: ../02-contribution/CON-001-contribution-model.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[CON-004]: ../02-contribution/CON-004-labs.md
[DOC-001]: ../07-documentation/DOC-001-documentation-standard.md
[DOC-002]: ../07-documentation/DOC-002-traceability-matrix.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DS-002]: DS-002-principles.md
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[ENG-003]: ../05-engineering/ENG-003-coding-agent-guidance.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[FND-006]: ../03-foundations/FND-006-motion.md
[FND-007]: ../03-foundations/FND-007-icons.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GLO-001]: ../08-reference/GLO-001-glossary.md
[GOV-001]: ../01-governance/GOV-001-operating-model.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[PAT-008]: ../09-patterns/PAT-008-dialogs.md
[PAT-009]: ../09-patterns/PAT-009-notifications.md
[PAT-010]: ../09-patterns/PAT-010-disabled-and-read-only-states.md
[PAT-011]: ../09-patterns/PAT-011-overflow-content.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
[REL-002]: ../06-release/REL-002-release-process.md
[REL-003]: ../06-release/REL-003-support-lifecycle.md
[REL-004]: ../06-release/REL-004-deprecation-and-migration.md
