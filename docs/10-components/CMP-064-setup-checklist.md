---
id: CMP-064
title: Setup checklist
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.6.1]
related: [CMP-016, CMP-024, CMP-032, CMP-065, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-004, PAT-010, QA-002, REL-001]
---

# Setup checklist

## Purpose

A setup checklist shows which steps are left before a product or a feature works, and starts each of them. It is the "Take action" goal of the onboarding pattern ([PAT-004]). The steps of one form are shown by the progress indicator ([CMP-032]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title and description
2. Button that hides the checklist (optional)
3. Progress bar with the number of completed steps
4. Step: a number or a check mark, a title and the expected time
5. Details of a step: a description and an action

## Variants

| Variant | Use |
|---|---|
| With details | Default. One step is open, with its description and action. |
| Titles only | Steps without a description or an action are plain rows. |

## States

- Step not complete, with its number
- Step complete, with a check mark
- Step open or closed
- Every step complete

## Sizes

One size. The checklist takes the width of its container. Rows are 48px high.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Background | `layer-01` |
| Title and steps | `text-primary` |
| Description and time | `text-secondary` |
| Number | `border-strong-01` |
| Check mark | `interactive`, `icon-on-color` |
| Lines | `border-subtle-01` |
| Row hover | `layer-hover-01` |
| Focus | `focus` |
| Type | `heading-03`, `body-01`, `body-compact-01`, `label-01` |

## Accessibility

- The steps are an ordered list. A step is a button with `aria-expanded`, and its name says "complete" or "not complete" ([QA-001]).
- The progress bar is named by its text: "2 of 5 steps complete".
- The text for a completed list is a status region, so it is announced.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the steps and the action of the open step |
| Enter, Space | Opens and closes a step |

## Content

- The title names the result: "Set up threat detection".
- A step starts with a verb and has a time estimate that is based on a measurement: "About 5 minutes" ([PAT-004]).
- Three to seven steps. Each one is a task that the user can finish at once.

## Related rules

- The first step that is not complete is open. When a step is completed, the next one opens.
- Steps can be done in any order, unless the product disables an action and says why ([PAT-010]).
- The product marks a step as complete when the work is done, not when the user opens it. It remembers when the user hides the list, and offers the list again from the help menu or the page ([PAT-004]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-032]: CMP-032-progress-indicator.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-010]: ../09-patterns/PAT-010-disabled-and-read-only-states.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
