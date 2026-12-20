---
id: CMP-032
title: Progress indicator
version: 1.3.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.41.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-016, CON-002, DOC-004, FND-003, FND-007, GOV-004, PAT-006, QA-002, REL-001]
---

# Progress indicator

## Purpose

A progress indicator shows the steps of a multistep form or task, which step the user is on and which steps are complete ([PAT-006]). The progress of a running process uses the progress bar ([CMP-016]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-046]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Step marker
2. Step label
3. Optional step description
4. Connector line between steps

## Variants

| Variant | Use |
|---|---|
| Horizontal | Above the form, for three to six steps. |
| Vertical | Beside the form, for more steps or long step labels. |

## States

Per step:

- Not started
- Current
- Complete
- Error, when the step has invalid data
- Disabled, when the step cannot be reached yet

## Sizes

One size. Markers are 16px icons ([FND-007]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Not started marker | `icon-secondary` |
| Current and complete marker, connector | `interactive` |
| Connector for steps not reached | `border-subtle-01` |
| Error marker | `support-error` |
| Label and description | `text-primary`, `text-secondary` |
| Disabled | `text-disabled`, `icon-disabled` |
| Focus | `focus` |
| Type | `body-compact-01`, `helper-text-01` |

## Accessibility

- An ordered list of steps; the current step has `aria-current="step"`.
- The state of each step is in its accessible name, not only in its marker: "Network, complete".
- Complete steps can be selected to go back to them.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves to the steps that can be selected |
| Enter | Opens the focused step |

## Content

- Step labels are short nouns: "Details", "Network", "Review".

## Related rules

- The last step of a multistep form is a review step ([PAT-006]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-016]: CMP-016-loading.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-046]: ../01-governance/GOV-004-decision-log.md#dec-046-six-supporting-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-007]: ../03-foundations/FND-007-icons.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
