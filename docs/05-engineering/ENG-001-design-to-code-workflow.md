---
id: ENG-001
title: Design-to-code workflow
version: 1.10.0
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-20
depends_on: [FND-001@1.5.3, FND-003@1.8.0, ENG-002@1.22.0, CON-002@1.5.1]
related: [CMP-001, CON-003, DOC-003, FND-002, GOV-004, QA-002, REL-002]
---

# Design-to-code workflow

## Sources of truth

| Artifact | Source of truth | Location |
|---|---|---|
| Token values | Token source (DTCG JSON) | `tokens/` in this repository |
| Component visual design and specification | Component specification, reviewed against the built component in Storybook | `docs/10-components/` in this repository |
| Component behavior and API | Code package | `packages/` in this repository |
| Usage guidance | Component specifications and pattern documents, until the documentation site exists ([ENG-002]) | `docs/` in this repository |
| Process and rules | This documentation set | `docs/` in this repository |

No artifact is maintained in two places. When two artifacts disagree, the source of truth above wins and the other is corrected.

## Token flow

1. A token change is made in `tokens/` through a pull request ([FND-001]). When the change alters a documented value, the same pull request updates the foundation document or the component specification ([CMP-001]), bumps its version and updates the pin in the token file ([DOC-003]).
2. The author runs `npm run tokens:build`. Style Dictionary reads the source and resolves references, and the build script writes CSS custom properties, Sass variables, JavaScript exports with TypeScript declarations and the Tailwind CSS theme to `packages/tokens/dist/`. The generated files are committed with the change.
3. The author runs `npm run tokens:check`, which checks the token structure, the contrast pairings in all four themes ([FND-002], [FND-003]), the document pins and the documented values.
4. CI repeats both steps. It fails when the committed outputs differ from a fresh build or when the token check fails ([QA-002]).
5. The tokens package is released with the next release ([REL-002]).

Generated files are never edited by hand.

## Component flow

| Step | Phase ([CON-002]) | Design output | Code output |
|---|---|---|---|
| 1. Proposal | Discovery | Problem and concept in the proposal issue | Optional prototype in `labs/` |
| 2. Specification | Delivery | Design specification meeting [CON-003] | API proposal in the issue |
| 3. Build | Delivery | Design review of the stories while the component is built | React component exported as `preview_<Name>` with stories |
| 4. Verification | Delivery | Design review of the built component in Storybook, in all four themes | Tests in [QA-002] |
| 5. Stabilization | Launch and scale | Specification marked Stable in [CMP-001] | `preview_` prefix removed |

DTrust designs in the specification and in code. There is no design tool library ([GOV-004], [DEC-021]).

## Property parity

Each specification names its variants and sizes with the values of the code properties, for example `kind=primary`, `size=md`. The React package uses the same names and values ([ENG-002]).

## Handoff

There is no separate handoff document. Designers link the specification in the issue. Engineers link the Storybook story and the pull request back. The issue holds both links until the asset is Stable.

## Storybook

Storybook is the reference for code behavior and the place of design review ([GOV-004], [DEC-022]). DTrust has one Storybook, for `@balxor/react`. Its configuration is in `.storybook/` and the stories are in `packages/react/src/stories/`. Every component has a default story and a playground story. Preview components appear under a Preview section. A toolbar switches between the four themes ([FND-003]), and the accessibility panel runs axe-core on each story, color contrast included.

The Storybook of the `main` branch is published at https://balxor.github.io/design-system/. The workflow `.github/workflows/storybook-pages.yml` builds and publishes it after every push to `main` ([GOV-004], [DEC-062]).

`npm run storybook` starts Storybook locally. `npm run storybook:build` writes a static build, which CI builds on every pull request that touches the packages.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[DEC-021]: ../01-governance/GOV-004-decision-log.md#dec-021-no-design-tool-library
[DEC-022]: ../01-governance/GOV-004-decision-log.md#dec-022-one-storybook-for-the-react-reference
[DEC-062]: ../01-governance/GOV-004-decision-log.md#dec-062-packages-on-github-packages-and-storybook-on-github-pages
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[ENG-002]: ENG-002-package-architecture.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-002]: ../06-release/REL-002-release-process.md
