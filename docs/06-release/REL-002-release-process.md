---
id: REL-002
title: Release process
version: 1.4.5
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-21
depends_on: [REL-001@1.3.4, QA-002@1.17.1, GOV-001@1.3.1]
related: [CON-001, DOC-003, ENG-002, GOV-003, GOV-004, REL-003, REL-004]
---

# Release process

## Cadence

| Release | Frequency | Timing |
|---|---|---|
| Minor | Every two weeks | Prerelease on the last Monday of the sprint; stable on the last Wednesday of the sprint |
| Patch | As needed | For P0 and urgent P1 issues ([GOV-003]) |
| Major | When a planned set of `enable-v<N>-*` flags is ready | Announced at least one quarter in advance ([REL-003]) |

## Roles

Each release has a release lead and a release sidekick from the core engineering team, rotating each sprint ([GOV-001]). The sidekick of one release becomes the lead of the next.

## Minor release steps

1. Code freeze for the release at the end of Friday before the last Monday of the sprint. Only fixes for issues found in the prerelease merge after it.
2. Monday: the release lead runs the version workflow with release type `preminor`. It creates version `X.Y.0-rc.0`, a git tag and a prerelease on the package registry ([ENG-002]) with the `next` tag.
3. Monday to Wednesday: the sidekick upgrades one consuming product to the prerelease and runs its smoke tests. Fixes produce `rc.1`, `rc.2` and so on with release type `prerelease`.
4. Wednesday: the release lead runs the version workflow with release type `minor`. The tag triggers the release workflow, which reruns the tests in [QA-002] and promotes the packages to the `latest` tag.
5. The product manager (core) publishes the release notes and the announcement.

The version workflow is not built yet ([ENG-002]). Until it is, the release lead sets the version in every package by hand and pushes the version tag. Versions 0.2.0 to 0.9.0 were released in this way, without a prerelease.

## Publishing

The workflow `.github/workflows/publish.yml` publishes the packages to GitHub Packages when a version tag is pushed ([GOV-004], [DEC-062]). It stops at the first step that fails:

1. Type check and tests ([QA-002]).
2. Build of the published form of every package, `npm run packages:build`. The build fails when the packages do not all have the same version.
3. Comparison of the package version with the tag, so `v0.2.0` publishes only version 0.2.0.
4. Installation of the packages in an empty product, `npm run packages:check`.
5. Publication. A version with a prerelease part, such as `0.3.0-rc.0`, gets the `next` tag; every other version gets the `latest` tag. A version that is already published is skipped, so a failed run can be repeated.

A published version is never replaced. A correction is a new version.

After the first publication of a new package, the release lead checks on its GitHub page that it is public. If it is private, the owner of the GitHub account changes the visibility in the package settings. GitHub does not allow a public package to become private again.

## Patch release steps

1. Create a `release/vX.Y.Z` branch from the tag of the version to fix.
2. Cherry-pick the fix commits.
3. Run the version workflow with release type `patch` on that branch.
4. Merge the fix into `main` if it is not already there.

## Rollback

If a stable release breaks consumers, the release lead either publishes a patch with the fix or moves the `latest` tag back to the previous stable version and publishes a patch that reverts the change. The choice and reason are posted in the release channel.

## Release notes

Release notes are generated from merged pull requests and grouped as:

- Breaking changes (major only)
- New features
- Preview changes
- Fixes
- Accessibility fixes
- Deprecations ([REL-004])
- Token changes
- Documentation changes, with the IDs of changed documents from this repository

Each entry names the contributor ([CON-001]).

## Release checklist

- All CI checks pass on the release commit.
- The documentation traceability check passes ([DOC-003]); every document changed in the release has a bumped version.
- Deprecations in this release are listed with their removal version.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-001]: ../02-contribution/CON-001-contribution-model.md
[DEC-062]: ../01-governance/GOV-004-decision-log.md#dec-062-packages-on-github-packages-and-storybook-on-github-pages
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[GOV-001]: ../01-governance/GOV-001-operating-model.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-003]: REL-003-support-lifecycle.md
[REL-004]: REL-004-deprecation-and-migration.md
