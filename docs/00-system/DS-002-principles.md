---
id: DS-002
title: Principles
version: 1.2.1
status: approved
owner: Design System Core Team
last_reviewed: 2026-12-20
depends_on: [DS-001@1.13.1]
related: [CON-002, CON-003, DOC-001, DOC-003, GOV-002, GOV-003, GOV-004, QA-001]
---

# Principles

These principles govern decisions about the DTrust Design System. When two options meet the requirements of a document, the option that better satisfies these principles is chosen. [GOV-002] uses them as review criteria for every decision record.

DTrust works by the principles below. Each has an operational meaning that the other documents apply.

## P1. Open

All system work is visible to DTrust teams. The backlog, decision log, specifications and source code are readable by every product team. Proposals and reviews happen in the repository or in recorded sessions.

Consequence: a decision that is not recorded in [GOV-004] is not in force.

## P2. Inclusive

Every asset meets the accessibility standard in [QA-001] before it reaches Stable status. Accessibility is a release criterion.

Consequence: an asset that fails a [QA-001] requirement cannot be promoted under [CON-002], whatever its business priority.

## P3. Modular and flexible

Assets are built as independent parts that product teams can compose and theme. Teams extend the system through tokens, composition and product extensions. They do not fork core assets.

Consequence: a product need that core assets cannot meet is raised through [GOV-003] and resolved as an enhancement, an extension or a documented exception.

## P4. User first

The end user of a DTrust product takes priority over the convenience of the designer or engineer who builds with the system. Usability evidence outranks preference.

Consequence: proposals in the Discovery phase of [CON-002] must include evidence of user need.

## P5. Consistency

The same problem is solved the same way across DTrust products. Design and code express the same values through shared tokens, so a change made once in a token reaches every product on its next upgrade.

Consequence: hard-coded values for color, spacing, type or motion are defects ([CON-003]).

## P6. Traceability

DTrust adds a sixth principle. Every rule in the system is written in exactly one document, and every document declares the documents it depends on. A change to a rule is traced to every document and asset it affects before it is released.

Consequence: [DOC-001] and [DOC-003] define the mechanism, and CI blocks changes that break it.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[DOC-001]: ../07-documentation/DOC-001-documentation-standard.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
