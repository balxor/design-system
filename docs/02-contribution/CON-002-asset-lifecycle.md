---
id: CON-002
title: Asset lifecycle
version: 1.5.1
status: approved
owner: Design System Lead
last_reviewed: 2026-12-20
depends_on: [GOV-001@1.3.1, GOV-002@1.1.1]
related: [CMP-001, CON-003, CON-004, DOC-003, ENG-001, GOV-003, GOV-004, PAT-001, QA-001, REL-001, REL-002, REL-004]
---

# Asset lifecycle

## Scope

This lifecycle applies to every component, pattern and token group in the DTrust Design System. It has three phases (Discovery, Delivery, Launch and scale) and six statuses: Draft, Preview candidate, Preview and Stable, and the two end-of-life statuses Deprecated and Removed, defined in [REL-004].

Asset types:

- Component: an asset that is designed and coded and can be imported into a product interface.
- Pattern: a task that can be accomplished in more than one way by combining components, with additional design guidance.
- Page template: a complete page structure for a recurring user goal, with fixed regions, required elements and allowed configurations ([PAT-001]).

## Phases and statuses

| Phase | Status | Definition | Location |
|---|---|---|---|
| Discovery | Draft | Partially complete, ready for validation. | Labs ([CON-004]) |
| Discovery | Preview candidate | Partially complete, with measurable results, named stakeholder teams and a stated business value. | Labs |
| Delivery | Preview | Mostly complete. Changes are still possible based on feedback. Available for production use. | Core or extension package, exported with the `preview_` prefix ([REL-001]) |
| Launch and scale | Stable | Complete across code, documentation and design specification. Meets [CON-003]. | Core or extension package, no prefix |
| End of life | Deprecated | Still shipped, replacement available, removal scheduled. | Same package, flagged ([REL-004]) |
| End of life | Removed | No longer shipped. | Next major version |

## Discovery

Purpose: research, exploration and validation of a proposed asset.

Entry: a proposal issue ([GOV-003]) or a Labs submission ([CON-004]).

The proposal answers these questions:

1. Does the asset duplicate something in the system, or is there a gap?
2. If it duplicates an existing asset, what evidence shows the proposal is better?
3. Is there an existing issue or proposal for the same gap?
4. What evidence shows that several DTrust teams need it?
5. What is the ratio of feasibility to impact, as assessed with an engineer and the accessibility specialist?

The community decides what is explored. The core team does not gate Discovery. A Draft becomes a Preview candidate when the contributors decide it meets the definition above.

Exit gate (Preview candidate to Preview): the core team, with the Design System Lead accountable ([GOV-002]), accepts the asset into Delivery. Criteria:

- Evidence of need from at least two DTrust product teams.
- No unresolved duplication with an existing asset.
- A feasibility assessment from an engineer and the accessibility specialist.
- A business impact statement. Business impact is the most important prioritization factor.

## Delivery

Purpose: build the asset to system quality with the people who proposed it.

Milestones:

1. The core team and the subject matter experts agree a quarterly plan with design, engineering and product management represented.
2. The component specification in `docs/10-components/` holds the source of truth for the design, with initial usage guidance ([ENG-001]).
3. At least two stakeholder teams are named for early use and feedback. DTrust has two product teams, DTrust Research and Development and DevOps, so both take part in every Preview asset ([GOV-004], [DEC-019]).
4. Specification, code and documentation work runs in parallel against [CON-003].
5. Any breaking change to an existing asset is placed behind a feature flag ([REL-001]).

While in Preview, the API can change between minor versions. Consumers accept this risk by importing a `preview_` export.

Exit gate (Preview to Stable). All conditions are required:

- At least one product has used the asset in production and given feedback.
- The asset has been available in Preview for at least three months.
- Every item in [CON-003] is complete.
- The accessibility specialist has signed off against [QA-001].
- Promotion is not a breaking change for current Preview users, or a codemod is provided ([REL-004]).

## Launch and scale

Purpose: make the Stable asset known and measured.

- The product manager (core) publishes a release announcement with the release notes ([REL-002]).
- Usage is tracked through package usage data ([GOV-001] measures).
- Owners keep the asset under the support commitments of its tier ([GOV-001]) until it is deprecated.

## Status record

Each asset's status is recorded in the asset's documentation page and in the component status table. For core components the table is the inventory in [CMP-001]. A status change is a documentation change and follows [DOC-003].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[CON-003]: CON-003-definition-of-done.md
[CON-004]: CON-004-labs.md
[DEC-019]: ../01-governance/GOV-004-decision-log.md#dec-019-two-stakeholder-teams-an-angular-package-and-a-tailwind-theme
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[GOV-001]: ../01-governance/GOV-001-operating-model.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
[REL-002]: ../06-release/REL-002-release-process.md
[REL-004]: ../06-release/REL-004-deprecation-and-migration.md
