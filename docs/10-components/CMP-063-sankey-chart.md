---
id: CMP-063
title: Sankey chart
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-017, CMP-036, CMP-048, CMP-049, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, FND-008, GOV-004, QA-002, REL-001]
---

# Sankey chart

## Purpose

A Sankey chart shows how an amount divides and joins on its way from sources to destinations, such as the traffic between network zones. The thickness of a flow shows its value. The connections themselves, without amounts, are shown by the service map ([CMP-048]) and the network topology ([CMP-049]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title and "View as table"
2. Unit
3. Node: a bar with a name and a total
4. Flow: a band from one node to the next
5. Tooltip with the flows of a node

## Variants

| Variant | Use |
|---|---|
| Two columns | Sources and destinations. |
| Several columns | With steps between them, such as a firewall. The component places each node from its flows. |

## States

- Default
- Node active: its flows are stronger and the others weaker
- Loading
- Table view

## Sizes

320px high by default. The chart takes the width of its container. Below 480px it keeps that width and scrolls inside its frame.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Node | `data-viz-categorical-01` to `data-viz-categorical-14` |
| Flow | The color of the node it comes from, at lower opacity |
| Names and values | `text-primary`, `text-secondary` |
| Outline of the active node | `icon-primary` |
| Tooltip | `background-inverse`, `text-inverse` |
| Type | `heading-compact-01`, `label-01`, `body-compact-01` |

## Accessibility

- The chart has a title, a summary in one sentence and a table with the columns From, To and the value ([FND-008]).
- Every node has its name and total as text, so the color carries no information of its own.
- The chart is one stop in the tab order. The arrow keys move through the nodes, and each one is announced with its total and its flows ([QA-001]).

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Moves through the nodes, column by column |
| Home, End | Moves to the first or last node |
| Esc | Clears the active node |

## Content

- The unit is in the title of the value: "Traffic (GB)".
- The summary names the largest flow and the exception, if there is one.

## Related rules

- Use at most about 12 nodes and 20 flows. Small ones are joined as "Other".
- Flows go from left to right and not in a loop. A zone that sends and receives is two nodes, one as a source and one as a destination.
- A node whose outgoing total is lower than its incoming total is shown with the higher one. The product explains the difference, for example with a node "Blocked".

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-048]: CMP-048-service-map.md
[CMP-049]: CMP-049-network-topology.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
