---
id: CON-004
title: Labs
version: 1.4.0
status: approved
owner: Design System Lead
last_reviewed: 2026-12-20
depends_on: [CON-002@1.5.1, GOV-001@1.3.1]
related: [CMP-001, ENG-002, GOV-003, GOV-004]
---

# Labs

## Purpose

DTrust Labs holds assets in the Discovery phase of [CON-002]. It lets any DTrust team explore and share a new component, pattern or utility before it meets the definition of done.

## Rules

1. Every Labs asset has the status Draft or Preview candidate.
2. When an asset reaches Preview it moves out of Labs into the Core or extension package.
3. Every asset has at least one named active contributor. This can be one person, a group or a guild.
4. Contributors organize their own development, maintenance, reviews and publishing. The core team gives advice in office hours but does not review Labs work.
5. An asset with no commit for two consecutive quarters is archived, whatever its status.
6. Labs assets may be used in products at the product team's own risk. They carry no support commitment ([GOV-001]).

## What Labs accepts

Design:

- A component or pattern concept that needs validation, as a draft specification or a prototype in code.
- Guidance from a guild that is not ready to publish.
- Design documentation for a Labs code asset.

Code:

- A component concept that needs validation.
- A new component built by a product team.
- A shared utility.

## Submission

1. Open a proposal issue with the `labs` label ([GOV-003]). State the contributors, the problem and the evidence collected so far.
2. Code goes into the `labs/` workspace of this repository through a pull request. The first contribution creates the workspace. Labs packages are published under a separate `labs` package scope ([ENG-002]). Core components that the core team builds in Discovery are an exception: they are exported from the `@balxor/react/labs` entry point until they pass the exit gate into Preview ([GOV-004], [DEC-036]).
3. Design work goes into the asset's folder in `labs/` as a draft specification and a prototype in code.

## Leaving Labs

An asset leaves Labs by promotion to Preview through the exit gate in [CON-002], or by archiving.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-002]: CON-002-asset-lifecycle.md
[DEC-036]: ../01-governance/GOV-004-decision-log.md#dec-036-checkbox-radio-button-and-toggle-get-code-as-preview-candidates
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[GOV-001]: ../01-governance/GOV-001-operating-model.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
