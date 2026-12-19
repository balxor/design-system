---
id: GOV-002
title: Governance and decision rights
version: 1.1.1
status: approved
owner: Design System Lead
last_reviewed: 2026-12-20
depends_on: [GOV-001@1.3.1, DS-002@1.2.1]
related: [DOC-003, GOV-004, QA-001]
---

# Governance and decision rights

## Purpose

This document states who decides what in the DTrust Design System, how a decision is recorded and how it can be appealed. Roles are defined in [GOV-001].

One decision is reserved to the core team: only the core team can move an asset from Discovery to Delivery in Core. The community decides what is explored in Discovery. The table below sets the rights for every other decision.

## Decision rights

R: responsible for doing the work. A: accountable, makes the final decision. C: consulted before the decision. I: informed after it.

| Decision | Core team | Design System Lead | Council | Accessibility specialist | Extension maintainer | Contributor |
|---|---|---|---|---|---|---|
| Start an asset in Labs (Draft) | I | I | | | | A, R |
| Promote Draft to Preview candidate | C | | | C | | A, R |
| Promote Preview candidate to Preview (enter Core) | R | A | C | C | C | C |
| Promote Preview to Stable | R | A | I | C (veto) | I | C |
| Deprecate a Stable asset | R | A | C | C | C | I |
| Add, rename or remove a core token | R | A | C | C | I | I |
| Change a theme value | R | A | I | C (veto) | I | I |
| Add a new theme | R | A | C | C (veto) | I | I |
| Publish a major version | R | A | C | C | I | I |
| Publish a minor or patch version | A, R | I | | | I | |
| Change a process document (GOV, CON, REL, DOC) | R | A | C | C | I | I |
| Change the accessibility standard ([QA-001]) | C | A | C | R | I | I |
| Grant an adoption exception | C | A | I | C | C | |
| Add or retire a product extension | C | A | C | I | R | |

The accessibility specialist holds a veto over promotion to Stable, theme value changes and new themes. A veto is recorded in [GOV-004] with the failed [QA-001] requirement.

## Decision records

Every decision marked A in the table above is recorded in [GOV-004] as a decision record before it takes effect. A record contains:

- An identifier in the form `DEC-NNN`.
- The date, the decision owner and the people consulted.
- The context: the problem and the evidence.
- The options considered.
- The decision and the principle in [DS-002] that settled it.
- The documents changed as a result, by document ID.

A decision record that changes a document triggers the change procedure in [DOC-003].

## Escalation and appeal

1. A contributor who disagrees with a review outcome raises it in the pull request or issue and tags the product manager (core).
2. If the disagreement is not resolved within one sprint, the Design System Lead decides.
3. Any Council member can bring a Lead decision to the next Council review. The Council can overturn it by a majority of members present. The accessibility veto cannot be overturned by the Council; it is resolved by meeting the [QA-001] requirement or by changing [QA-001] through its own decision path.

## Review of this document

The Design System Lead reviews this document once a year and whenever [GOV-001] changes.

<!-- link targets: written by scripts/doctrace.py links -->

[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[DS-002]: ../00-system/DS-002-principles.md
[GOV-001]: GOV-001-operating-model.md
[GOV-004]: GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
