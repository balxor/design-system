---
id: CMP-040
title: Meter
version: 1.2.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CON-003@1.10.4, FND-002@1.8.0, FND-008@1.6.1, QA-001@1.6.1]
related: [CMP-016, CMP-019, CMP-027, CON-002, CON-004, DOC-004, FND-003, GOV-004, QA-002, REL-001]
---

# Meter

## Purpose

A meter shows how far a measured value is from its limit or target, such as disk use, CPU load or licensed endpoints in use ([FND-008]). The progress of a running process uses the progress bar ([CMP-016]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Value as text, and the status word when a limit is passed
3. Track and bar
4. Optional target marker
5. Optional helper text, which names the limits or the target

## Variants

| Variant | Use |
|---|---|
| Plain | A value against its maximum. |
| With limits | The bar turns to the warning or error alert color above the limits, and the status word appears. |
| With target | A marker on the track for a target or a contract limit. |

## States

- Normal
- Warning: the value passed the warning limit
- Error: the value passed the error limit

## Sizes

One size. The meter takes the width of its container.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Label, value and helper | `text-secondary`, `text-primary`, `text-helper` |
| Track | `layer-accent-01` |
| Bar | `interactive`, `data-viz-alert-02`, `data-viz-alert-01` |
| Error status word | `text-error` |
| Target marker | `border-inverse` |
| Type | `label-01`, `body-compact-01`, `helper-text-01` |

## Accessibility

- The track has the `meter` role, with the label as its name and the value text, including the status, as `aria-valuetext`: "88%, above the warning limit".
- The status is a word next to the value, so color is not the only sign ([QA-001]).

## Content

- The label names the measure and the object: "Disk used on host-sample-01". The value uses the unit the reader knows: "720 of 1,000 GB".

## Related rules

- Status color follows [FND-008]: only the warning and error states use alert colors.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-016]: CMP-016-loading.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
