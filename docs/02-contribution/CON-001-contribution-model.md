---
id: CON-001
title: Contribution model
version: 1.3.4
status: approved
owner: Product Manager (core)
last_reviewed: 2026-12-20
depends_on: [QA-004@2.1.4, GOV-001@1.3.1, GOV-002@1.1.1, GOV-003@1.3.0, CON-002@1.5.1]
related: [CON-003, CON-004, DOC-001, DOC-003, ENG-001, FND-001, GOV-004, QA-001, QA-002, REL-001, REL-002]
---

# Contribution model

## Contribution types

| Type | Examples | Process |
|---|---|---|
| Fix | Bug fix in code, correction in a specification | Small contribution process below |
| Enhancement | New variant, new property, new state on an existing component | Small contribution process below, with a design specification |
| Documentation | Usage, style, code or accessibility guidance; corrections to process documents | Small contribution process below, plus [DOC-003] |
| Token change | New, renamed or removed token; changed value | Decision under [GOV-002], then small contribution process |
| New component or pattern | An asset that does not exist in Core | Asset lifecycle in [CON-002], starting in Labs ([CON-004]) |

Small additions, enhancements and bug fixes follow a three-step process. New components and patterns follow the full lifecycle.

## Small contribution process

### 1. Find or open the work item

- Search the backlog. Issues open for contribution carry `needs: code contribution` or `needs: design contribution` ([GOV-003]).
- If no issue exists, open one with the matching template and wait for a triage outcome.
- Comment on the issue to claim it. The product manager (core) assigns it.

### 2. Set up and refine

- Agree the scope in the issue with a core designer or engineer before starting.
- An enhancement needs a design specification approved by the design lead (core) before code starts. The specification meets the design specification checklist in [CON-003].
- Identify every document and asset the change touches. Run `python scripts/doctrace.py impact <ID>` for each document you expect to change ([DOC-003]).

### 3. Build, submit and review

- Open a pull request that links the issue. Use a draft pull request for proof-of-concept work.
- The pull request includes code, tests and documentation changes together, including the specification when the behavior or the appearance changes.
- CI runs the checks in [QA-002] and the traceability checks in [DOC-003].
- At least one core engineer reviews code. A core designer reviews visual and interaction changes. The accessibility specialist reviews any change to interaction, focus, color or content structure.
- The contributor addresses review comments. A core maintainer squash-merges the pull request.

## Requirements for every contribution

- Includes a delivery gate report ([QA-004]) when the change affects what a user sees.
- Uses existing tokens only ([FND-001]). A new token is a separate decision.
- Meets [QA-001] for the scope it changes.
- Keeps the public API stable within a major version ([REL-001]). Breaking changes go behind a feature flag.
- Updates the documents it affects and bumps their versions ([DOC-001]).
- Records a changelog entry in the pull request description using the categories in [REL-002].

## Recognition

Merged contributions are listed by contributor name in the release notes ([REL-002]).

<!-- link targets: written by scripts/doctrace.py links -->

[CON-002]: CON-002-asset-lifecycle.md
[CON-003]: CON-003-definition-of-done.md
[CON-004]: CON-004-labs.md
[DOC-001]: ../07-documentation/DOC-001-documentation-standard.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
[REL-002]: ../06-release/REL-002-release-process.md
