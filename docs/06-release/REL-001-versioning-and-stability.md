---
id: REL-001
title: Versioning and stability
version: 1.3.0
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-16
depends_on: [GOV-002@1.1.0, CON-002@1.5.0, ENG-002@1.20.0]
related: [CON-004, GOV-004, QA-002, REL-004]
---

# Versioning and stability

## Semantic versioning

All packages follow Semantic Versioning 2.0.0 for their public API (ENG-002).

| Change | Version | Examples |
|---|---|---|
| Breaking | Major | Removing or renaming a component, property, token or class; changing a default that alters behavior; dropping a browser |
| Additive | Minor | New component promoted to Stable, new property, new token, new feature flag, token value change that passes all pairings, deprecation of an API |
| Fix | Patch | Bug fix that restores specified behavior, accessibility fix, documentation fix |

Prerelease versions use the suffix `-rc.N`, for example `2.4.0-rc.0`.

## Stability levels

| Level | How it is exposed | Guarantee |
|---|---|---|
| Stable | Normal export, no prefix | No breaking change outside a major version |
| Preview | Export with the `preview_` prefix, for example `import { preview_DataTable as DataTable } from '@dtrust/react'`; or a new property documented as preview; or behind a feature flag | Can change in a minor version. Changes are listed in release notes. |
| Labs | Separate `@dtrust/labs-*` packages, or the `@dtrust/react/labs` entry point for core components in Discovery (CON-004) | No guarantee |
| Deprecated | Normal export with a runtime warning in development builds and a deprecation note in documentation | Removed in the next major version (REL-004) |

DTrust uses only the `preview_` prefix; there is no `unstable_` or experimental form.

## Feature flags

Feature flags let consumers adopt a future breaking change during the current major version. DTrust uses two flag forms.

| Flag form | Meaning | Default |
|---|---|---|
| `enable-<feature>` | A new behavior that is ready for testing and feedback. Generally stable. | Off |
| `enable-v<N>-<feature>` | A breaking change committed to major version N. Its API is fixed. | Off in the current major; on in major N |
| `enable-v<N>-release` | Turns on every `enable-v<N>-*` flag at once | Off |

A flag becomes `enable-v<N>-*` only when it has:

- Feedback from at least one early adopter product.
- Full unit, AVT and VRT coverage (QA-002).
- Storybook stories and documentation.
- A codemod in `@dtrust/upgrade` where the change can be automated (REL-004).

Renamed flags are kept as deprecated aliases until the next major version.

## Breaking change rule

Every breaking change ships first behind an `enable-v<N>-*` flag in the current major version. The next major version turns the flag on by default and removes the old behavior.
