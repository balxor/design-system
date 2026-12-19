---
id: GOV-003
title: Support and intake
version: 1.3.0
status: approved
owner: Product Manager (core)
last_reviewed: 2026-12-20
depends_on: [GOV-001@1.3.1, GOV-002@1.1.1]
related: [CON-002, DS-001, DS-002, ENG-002, GOV-004, QA-001, REL-002]
---

# Support and intake

## Channels

| Need | Channel | Response target |
|---|---|---|
| Bug, enhancement request, documentation error | GitHub issue in `balxor/design-system` using the matching issue template | Triage outcome within one sprint |
| Accessibility defect | GitHub issue with the `type: accessibility` label | Triage outcome within two working days |
| Question about usage | Team chat channel for the design system, or office hours | Best effort during working hours |
| New component or pattern proposal | GitHub issue with the `proposal` template, then the Discovery phase in [CON-002] | Acknowledged within one sprint |
| Adoption exception | GitHub issue with the `exception` template | Decided at the next Council review |
| Security issue in a package | Private report to the engineering lead (core) | Acknowledged within one working day |

The targets above follow the sprint rhythm of the core team ([GOV-001]). Accessibility issues are confirmed against [QA-001] before they are fixed.

The issue templates and the triage labels have not been created in the repository yet ([ENG-002]).

## Triage outcomes

Each triaged issue receives exactly one outcome label.

| Label | Meaning | Next step |
|---|---|---|
| `triage: needs more info` | The issue cannot be reproduced or lacks detail. | Reporter adds detail. Closed after two sprints without a reply. |
| `triage: will not fix` | The request is outside the system scope ([DS-001]) or conflicts with [DS-002]. | Closed with the reason. |
| `triage: confirmed, core fix` | The core team will fix it. | Added to the backlog with a priority. |
| `triage: confirmed, accepts contribution` | Valid, and a contributor can fix it. | Also labeled `needs: code contribution` or `needs: design contribution`. |
| `triage: needs design` | Expected behavior is not specified. | Design lead (core) writes or updates the specification first. |
| `triage: out of scope for now` | Valid but low priority. | Closed and reopened when priority changes. |

## Priority

| Priority | Criteria | Target |
|---|---|---|
| P0 | Security issue, data loss, or an accessibility defect that blocks a task for assistive technology users | Patch release ([REL-002]) |
| P1 | Broken behavior in a Stable asset without a workaround | Next minor release |
| P2 | Broken behavior with a workaround, or an inconsistency between a specification and code | Within two minor releases |
| P3 | Enhancement or minor visual issue | Planned through the roadmap |

## Office hours

Office hours run once per sprint with a design session and an engineering session ([GOV-001]). Questions asked twice in office hours are added to the guidance in the next release of the documentation.

## Adoption exceptions

A product team that cannot use a core asset files an exception. The record states the asset, the product, the reason, the expiry date and the planned resolution. The Design System Lead decides under [GOV-002] and records the decision in [GOV-004]. Exceptions expire after one quarter unless renewed.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DS-001]: ../00-system/DS-001-system-overview.md
[DS-002]: ../00-system/DS-002-principles.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[GOV-001]: GOV-001-operating-model.md
[GOV-002]: GOV-002-governance-and-decision-rights.md
[GOV-004]: GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[REL-002]: ../06-release/REL-002-release-process.md
