---
id: GLO-001
title: Glossary
version: 1.7.2
status: approved
owner: Product Manager (core)
last_reviewed: 2026-12-20
depends_on: [DS-001@1.13.1]
related: [CON-002, CON-003, CON-004, DOC-001, DOC-003, ENG-001, ENG-002, FND-001, FND-002, FND-003, FND-004, FND-005, FND-006, GOV-001, GOV-002, GOV-004, PAT-001, PAT-002, PAT-003, PAT-004, PAT-005, QA-002, QA-003, QA-004, REL-001, REL-004]
---

# Glossary

| Term | Definition | Defined in |
|---|---|---|
| Agent | An AI feature that runs actions for the user, within limits the user or an administrator sets. | [PAT-003] |
| AI notice | The fixed text shown below AI output that tells the user it can be wrong. | [PAT-003] |
| Asset | A component, pattern or token group managed by the system. | [CON-002] |
| Autonomy level | How much an agent may do without asking: Suggest, Ask before changes, or Act and report. | [PAT-003] |
| AVT | Automated accessibility verification test. | [QA-002] |
| Client branding | Brand colors and logo of a client organization applied to the limited brand areas of a product. | [FND-003] |
| Codemod | A script in `@balxor/upgrade` that rewrites consumer code for a migration. | [REL-004] |
| Command palette | A dialog opened with Ctrl+K or Cmd+K that searches actions, pages and records. | [PAT-005] |
| Component | An asset that is designed and coded and can be imported into a product interface. | [CON-002] |
| Component token | A token used by exactly one component. | [FND-001] |
| Confidence label | A label in words that states how well an AI answer is supported by sources. | [PAT-003] |
| Control size | The height of buttons, fields and rows: `sm` 32px, `md` 40px or `lg` 48px, set per screen type. | [FND-004] |
| Core | The tier maintained by the Design System Core Team. | [GOV-001] |
| Council | The Design System Council, the decision body for items in [GOV-002]. | [GOV-001] |
| Decision record | An entry `DEC-NNN` in the decision log. | [GOV-004] |
| Delivery gate | The pass or fail report required before a change a user can see is merged, promoted or released. | [QA-004] |
| Deprecated | A status for an asset that still ships but has a replacement and a removal version. | [REL-004] |
| Design brief | The `DESIGN.md` file that sets a product's roles, screen types and control sizes, theme, type set and direction levels. | [QA-004] |
| Direct dependent | A document that lists another document in its `depends_on`. | [DOC-003] |
| Direction levels | Energy, rhythm and motion, each set from 1 (calm) to 3 (bold) in the design brief. | [QA-004] |
| DTCG | Design Tokens Community Group format, used for the token source file. | [FND-001] |
| Emphasis type | Type tokens at weight 600 for key figures and overview page titles. | [FND-005] |
| Evaluation | A test of AI output quality: a prompt set, a context set and pass or fail checks. | [QA-002] |
| Explicit save | A save model where changes are kept only when the user selects a commit action. | [PAT-002] |
| Expressive moment | One of the moments listed in [FND-006] where expressive motion is allowed, such as the confirmation when a long task completes. | [FND-006] |
| Extension | A package of components shared by products in one DTrust domain, built on Core. | [GOV-001] |
| Feature flag | A switch that turns on a new or future behavior in the current major version. | [REL-001] |
| Hard gate | A quality rule whose breach blocks release without exception. | [QA-003] |
| Intent preview | The list of steps, records and systems an agent shows before it runs a plan. | [PAT-003] |
| Labs | The tier for Draft and Preview candidate assets. | [CON-004] |
| Layer | A container level stacked on the page background. | [FND-002] |
| Layout type | Edge to edge, full width or fixed width: how a page uses margins as the viewport grows. | [FND-004] |
| Onboarding | Guidance a product shows on first use, after a significant change or when a user opens a feature for the first time. | [PAT-004] |
| Page template | A complete page structure for a recurring user goal, with fixed regions and allowed configurations. | [PAT-001] |
| Pattern | A combination of components with guidance for a recurring task. | [CON-002] |
| Pin | The version of an upstream document recorded in `depends_on`. | [DOC-001] |
| Preview | A status for an asset available in production with an API that can still change. | [CON-002] |
| Primitive token | A raw value from a scale, used only by other tokens. | [FND-001] |
| Purpose gate | A quality rule that allows a technique only with a written reason. | [QA-003] |
| Quality lock | A consistency rule that must be met before Stable status. | [QA-003] |
| Role preset | The default view of a collection, or arrangement of a page, for one role. | [PAT-002] |
| Saved view | A named set of filters, sort order, columns and row size for a collection. | [PAT-002] |
| Semantic token | A token named for its role, mapped to a primitive per theme. | [FND-001] |
| Stable | A status for an asset that meets the definition of done. | [CON-003] |
| Telemetry | Usage data collected by component packages in CI builds. | [ENG-002] |
| Theme | A complete set of values for color tokens. | [FND-003] |
| Transitive dependent | A document that depends on a changed document through one or more other documents. | [DOC-003] |
| VRT | Visual regression test. | [QA-002] |

<!-- link targets: written by scripts/doctrace.py links -->

[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[CON-004]: ../02-contribution/CON-004-labs.md
[DOC-001]: ../07-documentation/DOC-001-documentation-standard.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[FND-006]: ../03-foundations/FND-006-motion.md
[GOV-001]: ../01-governance/GOV-001-operating-model.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
[REL-004]: ../06-release/REL-004-deprecation-and-migration.md
