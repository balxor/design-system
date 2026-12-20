---
id: CMP-062
title: Geographic map
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.6.1]
related: [CMP-017, CMP-027, CMP-036, CMP-049, CON-002, CON-004, DOC-004, FND-002, FND-003, FND-004, FND-005, FND-008, GOV-004, QA-002, REL-001]
---

# Geographic map

## Purpose

A geographic map shows where something happens: the sources of blocked connections, or the status of sites. It is used when the place helps the reader to decide. A comparison of countries by value is easier to read in a bar chart ([CMP-036]), and the connections between devices in a network topology ([CMP-049]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title and "View as table"
2. Coastlines
3. Mark for each location
4. Name of the location (optional)
5. Tooltip
6. Legend of the status shapes, when status is used
7. Number of locations outside the map, when there are any

## Variants

| Variant | Use |
|---|---|
| Value | The area of the mark shows the value. |
| Status | The shape and the color of the mark show the status: a square for down, a triangle for degraded, a circle for up. |
| World | Default. From 84 degrees north to 56 degrees south. |
| Southeast Asia | From 90 to 145 degrees east and from 24 degrees north to 14 degrees south. |

## States

- Default
- Location active, by pointer or keyboard
- Loading
- Table view

## Sizes

The map takes the width of its container and keeps its proportions.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Sea | `layer-01` |
| Land | `layer-accent-01` |
| Mark without a status | `data-viz-categorical-01` |
| Status marks | `support-success`, `support-warning`, `support-error` |
| Outline of every mark | `icon-primary` |
| Names | `text-primary` |
| Tooltip | `background-inverse`, `text-inverse` |
| Type | `heading-compact-01`, `label-01`, `body-compact-01` |

## Accessibility

- The map has a title, a summary in one sentence and a table with every location, also the ones outside the map ([FND-008]).
- The map is one stop in the tab order. The arrow keys move through the locations, the highest value first, and each one is announced with its status and value ([QA-001]).
- Status has a shape as well as a color, and every mark has an outline that reaches 3:1 on land and on sea.

Keyboard:

| Key | Action |
|---|---|
| Arrow keys | Moves through the locations |
| Home, End | Moves to the first or last location |
| Enter, Space | Opens the details of the location, when the product offers them |
| Esc | Clears the active location |

## Content

- The title says what is counted, where and when.
- A location is named as the users name it: a site name for their own sites, a country name for sources outside.

## Related rules

- The map has no borders between countries and names no country by itself. This avoids a position on disputed borders, and locations carry the information.
- The source of a connection is the registered location of its address. It can be wrong, so the text around the map does not call it the location of a person.
- The coastlines are data from Natural Earth, which is in the public domain. They are part of the package: the map loads nothing from another server and works without internet access.
- Streets, zoom and drawing on the map are not part of the component.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-036]: CMP-036-chart.md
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
