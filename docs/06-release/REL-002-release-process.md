---
id: REL-002
title: Release process
version: 1.2.0
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-16
depends_on: [REL-001@1.3.0, QA-002@1.15.0, GOV-001@1.3.0]
related: [CON-001, DOC-003, GOV-003, GOV-004, REL-003, REL-004]
---

# Release process

## Cadence

| Release | Frequency | Timing |
|---|---|---|
| Minor | Every two weeks | Prerelease on the last Monday of the sprint; stable on the last Wednesday of the sprint |
| Patch | As needed | For P0 and urgent P1 issues (GOV-003) |
| Major | When a planned set of `enable-v<N>-*` flags is ready | Announced at least one quarter in advance (REL-003) |

## Roles

Each release has a release lead and a release sidekick from the core engineering team, rotating each sprint (GOV-001). The sidekick of one release becomes the lead of the next.

## Minor release steps

1. Code freeze for the release at the end of Friday before the last Monday of the sprint. Only fixes for issues found in the prerelease merge after it.
2. Monday: the release lead runs the version workflow with release type `preminor`. It creates version `X.Y.0-rc.0`, a git tag and a prerelease on the package registry with the `next` tag.
3. Monday to Wednesday: the sidekick upgrades one consuming product to the prerelease and runs its smoke tests. Fixes produce `rc.1`, `rc.2` and so on with release type `prerelease`.
4. Wednesday: the release lead runs the version workflow with release type `minor`. The tag triggers the release workflow, which reruns the tests in QA-002 and promotes the packages to the `latest` tag.
5. The product manager (core) publishes the release notes and the announcement.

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
- Deprecations (REL-004)
- Token changes
- Documentation changes, with the IDs of changed documents from this repository

Each entry names the contributor (CON-001).

## Release checklist

- All CI checks pass on the release commit.
- The documentation traceability check passes (DOC-003); every document changed in the release has a bumped version.
- Deprecations in this release are listed with their removal version.
