---
id: GOV-001
title: Operating model
version: 1.3.1
status: approved
owner: Design System Lead
last_reviewed: 2026-12-20
depends_on: [DS-001@1.13.1, DS-002@1.2.1]
related: [CON-001, CON-003, CON-004, FND-001, GOV-002, GOV-003, GOV-004, QA-001, REL-002, REL-003]
---

# Operating model

## Model

The DTrust Design System runs as a federated model with a central team. A dedicated Design System Core Team owns the core layer and the operating process. Product groups own extensions built on the core. Any DTrust designer or engineer can contribute under [CON-001].

Core is maintained by a core team of designers and front-end developers. Product extensions are a specialized layer on top of Core with their own maintainers. Community packages serve specific domains and are maintained by the teams that use them.

## Tiers

| Tier | Content | Ownership | Support commitment |
|---|---|---|---|---|
| Core | Foundations, tokens, themes, Stable core components, patterns, guidance | Design System Core Team | Every issue and pull request receives a response under [GOV-003]. |
| Product extension | Components and patterns shared by several products in one DTrust domain | Named extension maintainers in a product group | Response under the targets the extension publishes; must meet [CON-003] to be Stable. |
| Community package | Assets for a narrow audience | Contributing team | Best effort; no core support commitment. |
| Labs | Draft and Preview candidate assets | Asset contributors | None. Inactive assets are archived ([CON-004]). |

No product extension exists at this time ([GOV-004], [DEC-007]). A product group can propose one at any time through the decision path in [GOV-002]. An extension depends on Core and never redefines a core token or component. It may add component tokens under its own prefix ([FND-001]).

## Roles

DTrust holds every role below ([GOV-004], [DEC-006]). Individual names are not assigned. When DTrust assigns a person to a role, a decision record names the person and this document is updated.

| Role | Responsibilities |
|---|---|
| Design System Lead | Owns the roadmap, chairs the Design System Council, approves releases of major versions, owns this document. |
| Design System Core Team | Designers, front-end engineers, an accessibility specialist and a product manager who build and maintain core assets. Works in two-week sprints. |
| Design lead (core) | Owns the design specifications, the foundations guidance and the design review of built components. |
| Engineering lead (core) | Owns code packages, the token pipeline, CI and the release process. |
| Accessibility specialist | Owns [QA-001], reviews every promotion to Preview and Stable. |
| Product manager (core) | Owns intake, prioritization, adoption metrics and release communication. |
| Extension maintainer | Named owner of a product extension. Accountable for its quality and support. |
| Contributor | Any DTrust designer or engineer who submits work under [CON-001]. |
| Release lead and release sidekick | Rotating pair from the core engineering team who run one release cycle ([REL-002]). |
| Design System Council | Design System Lead, core design and engineering leads, accessibility specialist and one representative from each product group with an extension. Decides on items listed in [GOV-002]. |

## Team rhythm

| Event | Frequency | Participants | Output |
|---|---|---|---|
| Sprint planning | Every two weeks | Core team | Sprint backlog drawn from the triaged backlog |
| Triage | Weekly | Product manager, one designer, one engineer | Issues labeled and assigned an outcome ([GOV-003]) |
| Office hours | Once per sprint, design and engineering sessions | Core team and any product team | Answers, recorded questions, new issues |
| Council review | Monthly, or on request for urgent items | Design System Council | Decision records in [GOV-004] |
| Release | Every two weeks | Release lead and sidekick | Minor release ([REL-002]) |

## Adoption model

Every DTrust product that ships a user interface builds it with Core. Products in a domain with an extension also use that extension. A product that cannot use a core asset records an exception through [GOV-003]. Exceptions are reviewed each quarter and either closed, turned into an enhancement or renewed.

## Measures

The product manager reports these measures each quarter to the Council:

- Adoption: share of DTrust products on a supported major version ([REL-003]).
- Coverage: share of product UI built from system components, measured from package usage data.
- Responsiveness: median time from issue creation to triage outcome.
- Quality: open accessibility defects by severity ([QA-001]).
- Currency: number of products on a version in Maintenance or End of life.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-001]: ../02-contribution/CON-001-contribution-model.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[CON-004]: ../02-contribution/CON-004-labs.md
[DEC-006]: GOV-004-decision-log.md#dec-006-role-holders
[DEC-007]: GOV-004-decision-log.md#dec-007-product-extensions
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[GOV-002]: GOV-002-governance-and-decision-rights.md
[GOV-003]: GOV-003-support-and-intake.md
[GOV-004]: GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[REL-002]: ../06-release/REL-002-release-process.md
[REL-003]: ../06-release/REL-003-support-lifecycle.md
