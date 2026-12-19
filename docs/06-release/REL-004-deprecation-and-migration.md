---
id: REL-004
title: Deprecation and migration
version: 1.3.0
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-20
depends_on: [REL-001@1.3.4, REL-003@1.1.4, CON-002@1.5.1]
related: [ENG-002, GOV-003, GOV-004]
---

# Deprecation and migration

## Rule

Nothing in the public API is removed without first being deprecated.

## Deprecation steps

1. A decision record in [GOV-004] states what is deprecated, why, the replacement and the removal version.
2. The asset's status changes to Deprecated ([CON-002]).
3. A minor release ships the deprecation. The release notes list it under Deprecations.
4. Development builds log a warning that names the replacement and the removal version. Production builds do not log.
5. The documentation page shows a deprecation notice at the top with a link to the replacement.
6. A codemod is added to `@balxor/upgrade` where the change can be automated.
7. The next major version removes the asset. Its status becomes Removed.

The minimum period between deprecation and removal is one full minor release cycle and the time until the next major version.

`@balxor/upgrade` does not exist yet ([ENG-002]). It is created with the first codemod.

## Migration support for a major version

Each major version provides:

- A migration guide listing every breaking change, the reason, and the before and after usage.
- Codemods run as `npx @balxor/upgrade migrate <codemod-name> --write`. Sass and Web Component changes that cannot be automated are listed as manual steps.
- The `enable-v<N>-release` flag ([REL-001]), so that products can test the new major inside the current one.
- An office hours session dedicated to the migration ([GOV-003]).

## Token deprecation

A renamed token keeps its old name as an alias that points to the new token. The alias is removed in the next major version. The token build emits a list of deprecated aliases, and a lint rule flags their use in product code.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[REL-001]: REL-001-versioning-and-stability.md
