---
id: REL-003
title: Support lifecycle
version: 1.1.4
status: approved
owner: Design System Lead
last_reviewed: 2026-12-20
depends_on: [REL-001@1.3.4, GOV-003@1.3.0]
related: [QA-001]
---

# Support lifecycle

## Phases of a major version

Each major version passes through these phases.

| Phase | Starts when | What ships | Accessibility retest ([QA-001]) |
|---|---|---|---|
| Preview | The first `enable-v<N>-*` flag is committed in the previous major | Flags inside the previous major | Yes, as part of that major |
| Prerelease | The first `N.0.0-rc.0` is published | Prereleases for early adopter products | Yes |
| Active | `N.0.0` is published | Minor releases every two weeks, patches as needed | Yes |
| Maintenance | The next major version becomes Active | Security fixes and P0 and P1 fixes only. Other fixes by request through [GOV-003]. | No |
| End of life | Twelve months after Maintenance starts | Nothing | No |

Only one major version is Active at a time. DTrust offers no long-term support designation; a product that needs a longer Maintenance period requests an adoption exception ([GOV-003]).

## Schedule

The Design System Lead publishes the schedule of every major version in the release notes and on the documentation site, with the dates of each phase. The Maintenance start and End of life dates are announced when the next major enters Prerelease.

## Consumer obligations

- Products move to the Active major version before the previous one reaches End of life.
- Products on a Maintenance version receive no new components or tokens.
- Products report blocking migration issues through [GOV-003] during Prerelease.

<!-- link targets: written by scripts/doctrace.py links -->

[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
