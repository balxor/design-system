---
id: CMP-027
title: Status indicator
version: 1.8.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.0.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0]
related: [CMP-015, CMP-017, CMP-018, CON-002, ENG-002, FND-003, FND-007, GOV-004, QA-002, QA-003, REL-001]
---

# Status indicator

## Purpose

A status indicator shows the state of an item, such as a sensor that is offline or an alert under investigation, with an icon and a text label. Its severity variant ranks findings, alerts and incidents. It is used in table cells, lists and summaries. A message about the result of an action is a notification ([CMP-015]). A category or a filter value is a tag ([CMP-018]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Status or severity icon, 16 by 16px, or an outlined dot for a neutral status
2. Label

## Variants

| Variant | Use |
|---|---|
| Error | A problem that needs action, such as "Review overdue". |
| Warning | A state that needs attention soon, such as "Awaiting signature". |
| Success | A completed or healthy state, such as "Signed". |
| Information | A state the user should know about, such as "Expiring soon". |
| Neutral | A state with no urgency, such as "Draft". |

### Severity

The severity variant ranks findings, alerts and incidents on four levels. Each level has its own shape as well as its own color, so the levels can be told apart without color. Products that rank severity use these four levels and these labels ([GOV-004] [DEC-037]).

| Level | Icon | Color | Use |
|---|---|---|---|
| Critical | `OctagonAlert` | `support-error` | Active harm or a direct path to it. Act now. |
| High | `TriangleAlert` | `support-caution-major` | Serious risk. Act within the working day. |
| Medium | `Diamond` | `support-caution-minor` | Risk that needs a planned fix. |
| Low | `CircleArrowDown` | `support-info` | Minor risk or a finding for review. |

The label is the level name, optionally followed by a noun: "Critical", "High severity". A table column that shows severity sorts from Critical to Low.

## States

- Static. The indicator is not interactive. When the status opens more detail, the surrounding row or link carries the action.

## Sizes

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Icon per status | `support-error`, `support-warning`, `support-success`, `support-info`; the warning icon also uses `icon-on-warning` ([FND-007]) |
| Neutral dot | `icon-secondary` |
| Severity icons | `support-error`, `support-caution-major`, `support-caution-minor`, `support-info`; High and Medium are filled shapes with an `icon-on-warning` mark, Critical and Low are outlined |
| Label | `text-primary` |
| Corner radius of the dot | `radius-full` |
| Type | `body-compact-01` |

## Accessibility

- The label states the status in words. The color and the icon repeat it and never carry it alone ([QA-001]).
- The icon is decorative and hidden from assistive technology, because the label carries the meaning.

Keyboard:

| Key | Action |
|---|---|
| None | The indicator does not take focus. |

## Content

- Labels are one to three words in sentence case and name the state, not the color: "Review overdue", not "Red".
- The same state uses the same label and the same variant on every screen of a product.

## Related rules

- Support colors signal status only ([QA-003] [DQ-23]). Tags never show status ([CMP-018]).
- Data tables show status in a column with this component ([CMP-017]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-015]: CMP-015-notification.md
[CMP-017]: CMP-017-data-table.md
[CMP-018]: CMP-018-tag.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DQ-23]: ../04-quality/QA-003-design-quality-rules.md#dq-23
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-007]: ../03-foundations/FND-007-icons.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
