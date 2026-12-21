---
id: QA-002
title: Testing strategy
version: 1.17.1
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-20
depends_on: [QA-001@1.8.0, ENG-002@1.22.0]
related: [CMP-001, CON-003, DOC-003, ENG-001, ENG-003, FND-002, FND-006, GOV-004, PAT-003, QA-003, QA-004, REL-002]
---

# Testing strategy

## Test types

| Type | Tool category | Scope | Gate |
|---|---|---|---|
| Unit | Test runner with DOM testing library | Component logic, properties, events | At least 80% of functions, lines and statements for Stable assets |
| Visual regression (VRT) | `npm run vrt`: Playwright screenshots of the Storybook stories, compared pixel by pixel with the baselines in `tests/vrt/__screenshots__` | Every story of each component, which covers the default and the playground states, plus the open state of the command palette | No difference from the baselines. An intended change updates the baselines with `npm run vrt:update` in the same pull request, and the reviewer approves the new images. |
| Automated accessibility (AVT) | End-to-end browser tests with an accessibility rules engine | Default state, advanced states, keyboard navigation | No new violations |
| Contrast pairing | `npm run tokens:check` | Every pairing in `tokens/color/pairings.json`, in every theme ([FND-002]) | All pairings pass, except listed exceptions |
| Token build | `npm run tokens:build` | The source builds to every output without error; outputs are identical to the committed files in `packages/tokens/dist/` | Build passes and nothing differs |
| Component tests | `npm test` | Behavior, keyboard interaction and an axe-core accessibility scan for every component in `@balxor/react` and every state of the pilot pages (Security overview, Contracts overview, Service health, Maintenance schedule and Detection rules), without the color contrast rule, which the contrast pairing check covers; a style test that fails on raw colors, lengths and durations in `@balxor/styles`; a test that the Tailwind theme gives utilities only for tokens ([CON-003], [ENG-002]) | All tests pass |
| Type check | `npm run typecheck` | The public interfaces of `@balxor/react` and `@balxor/icons` | No type errors |
| Package installation | `npm run packages:build`, then `npm run packages:check` | The packages in the form in which they are published, installed in an empty product: type check, build, server rendering and the `dtrust-agents` tool ([ENG-002], [REL-002]) | Every step passes |
| Token sync | `npm run tokens:check` | Token structure, identical token names in every theme, document pins, the values in [FND-002] to [FND-006] against the source ([DOC-003]), and every component specification against the token source ([CMP-001]) | All checks pass |
| Coding agent guidance | `npm run agents:check` and the tests in `packages/agents/` | The generated guidance is identical to a fresh build from the documents and the `@balxor/react` exports, and the `dtrust-agents` tool writes, checks and removes its files in a product repository ([ENG-003]) | Nothing differs and all tests pass |
| Documentation traceability | `scripts/doctrace.py` | Front matter, pins, isolation, matrix currency ([DOC-003]) | All checks pass |
| Manual screen reader | JAWS, NVDA, VoiceOver | Promotion to Stable ([QA-001]) | Signed off by the accessibility specialist |

The end-to-end browser tests (AVT) and the measurement of unit test coverage are not built yet ([ENG-002]). The axe-core scan in the component tests and the accessibility panel in Storybook check accessibility in the meantime.

## Test tags

End-to-end tests use these tags:

- `@avt`: every accessibility test.
- `@avt-default-state`: the component in its default state.
- `@avt-advanced-states`: open, expanded, error, selected and similar states.
- `@avt-keyboard-nav`: keyboard interaction.

The results of tagged tests feed the accessibility status shown on each component's documentation page.

## Themes in visual tests

VRT runs in the White theme, the Gray 100 theme and the small breakpoint by default. Gray 10 and Gray 90 run on request and before each major release.

## Framework packages

Unit, VRT and AVT tests run on `@balxor/react`, the only component package ([ENG-002]). VRT runs on its Storybook ([ENG-001]).

The VRT baselines are Linux screenshots taken in the pinned Playwright container (`mcr.microsoft.com/playwright`, the version of `@playwright/test`). `npm run vrt` runs that container through Docker, and CI runs the same image, so fonts render the same on every machine. Screenshots taken on another operating system differ and are not used as baselines. When the Playwright version changes, the image tag in `tests/vrt/run.mjs` and `.github/workflows/packages.yml` changes with it, and the baselines are created again.

## Where tests run

| Event | Tests |
|---|---|
| Pull request | Unit, VRT, AVT, contrast pairing, token build, token sync, documentation traceability |
| Merge to `main` | All pull request tests, then a canary build, which is not built yet ([ENG-002]) |
| Prerelease | All tests plus a smoke test in one consuming product ([REL-002]) |
| Stable release | Release workflow repeats the build and publishes only if all tests pass |

## AI output evaluation

Product teams that ship an AI feature ([PAT-003]) test the quality of its output with evaluations. An evaluation gives the feature a set of inputs and checks each output against written criteria. The design system defines the method; the team that owns the feature runs it.

### Parts of an evaluation

| Part | Content |
|---|---|
| Prompt set | Requests written the way users write them, covering the main scenarios, unclear requests and edge cases. |
| Context set | The records, documents or messages the feature may use to answer. |
| Checks | Pass or fail criteria from the tables below. |
| Reference set | A small set of inputs with expected outputs that reviewers have agreed on, used to compare results between runs. |

### Order of checks

Grounding is checked first. An output that fails grounding is not checked further.

| Check | Pass if | Fail if |
|---|---|---|
| Grounding | Every key claim can be traced to the context set or the request. | Any owner, date, figure, commitment or decision appears that the source does not contain ([QA-003] [DQ-01]). |
| Decisions | A decision is stated only when the source records it. | Discussion or a possibility is presented as a decision. |
| Missing information | The output asks for missing required information or says it is missing. | The output continues as if the information were known. |
| Scope | The output stays within the request and the available data. An agent runs only the steps shown in its intent preview ([PAT-003]). | The output adds assumptions or tasks that were not requested, or the agent changes a record the preview did not show. |
| Completeness | The output contains what the user needs to finish the task. | Required content is missing. |
| Relevance | The output answers what was asked. | The output is mostly about something else. |
| Usefulness | The next step or decision is clear without further interpretation. | The user must work out what the output means for the task. |
| Transparency | The output separates what is known, uncertain and assumed. Where a confidence label is shown ([PAT-003]), it matches the grounding result. | The output states uncertain content with full confidence, or its confidence label does not match the grounding result. |

Each check must give the same result when two reviewers apply it to the same output. A check that reviewers disagree on is rewritten.

### When evaluations run

- Before the first release of the feature.
- Before each release of the feature.
- After any change to the model, the instructions given to the model or the data sources.

Each run uses the same prompt set as the previous run, so results can be compared. Results are stored with the release record of the feature and attached to the delivery gate report ([QA-004]).

### Reading changes between runs

| Signal | Action |
|---|---|
| A new type of failure appears | Treat it as a change in behavior and find the cause. |
| The same failure appears more often | Tighten the requirement or the constraint that the output breaks. |
| Failures cluster in one scenario | Add prompts for that scenario. |
| Results improve with no known change | Check whether the evaluation still tests the right behavior. |
| Reviewers disagree more often | Rewrite the checks so they are observable. |
| No failures over several runs | Add harder, realistic prompts. |

A failure that appears once and does not repeat is recorded but not acted on until it repeats. Each problem reported in production, and each recurring feedback category ([PAT-003]), is added to the prompt set.

### Matching the fix to the failure

| Failure | Fix |
|---|---|
| The output adds unsupported details | Make the requirement state what is allowed and what is not. |
| The output behaves differently for similar requests | Extend the prompt set to cover the variation, then fix the instructions. |
| The output continues without required information | Make the required data available, or define what the feature does when it is missing. |
| Reviewers disagree | Rewrite the checks. |

One area is changed at a time, and the same prompt set is run again to confirm which change fixed the failure.

## Ownership

The contributor writes tests for their change. The core engineer reviewing the pull request confirms the coverage gate. The accessibility specialist owns the AVT rules configuration.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[DQ-01]: QA-003-design-quality-rules.md#dq-01
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[ENG-003]: ../05-engineering/ENG-003-coding-agent-guidance.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-006]: ../03-foundations/FND-006-motion.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[QA-001]: QA-001-accessibility-standard.md
[QA-003]: QA-003-design-quality-rules.md
[QA-004]: QA-004-design-brief-and-delivery-gate.md
[REL-002]: ../06-release/REL-002-release-process.md
