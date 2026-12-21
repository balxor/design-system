---
id: CMP-048
title: Service map
version: 1.5.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CMP-017@1.14.0, CON-003@1.10.4, FND-008@1.8.0, PAT-001@1.5.2, QA-001@1.8.0]
related: [CMP-002, CMP-036, CMP-047, CON-002, CON-004, DOC-004, ENG-002, FND-002, FND-003, FND-004, FND-007, GOV-004, QA-002, REL-001]
---

# Service map

## Purpose

A service map shows the services of an application, the databases, queues and external services they use, and the calls between them, with the health of each. The user sees where a problem starts and which services it reaches. It follows the flow and topology template ([PAT-001]): nodes are laid out automatically by ELK, the layered algorithm of elkjs ([ENG-002]), from callers on the left to the services they call on the right. Links are routed with right angles and rounded corners.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Service health pilot ([DEC-053]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title, stating the insight, and the "View as table" button ([CMP-002])
2. Nodes: kind icon, name, one line of detail, status icon
3. Links: arrows from caller to callee, with an optional label such as calls per minute
4. Status of nodes and links: border and line style, and an icon on nodes

## Variants

| Variant | Use |
|---|---|
| Default | The only variant. Node kinds are service, database, queue and external service. |

## States

- Default
- Node hovered or focused: its links and linked nodes stay in full color, the rest fade to 30%
- Node selected
- Node and link status: normal, warning, error, unknown
- Table view
- Laying out: a skeleton fills the map area and the area is marked busy until ELK returns the layout, usually within a fraction of a second
- Layout failed: if elkjs cannot be loaded or ELK fails, the skeleton is replaced by the message "The map could not be drawn. Use View as table, or reload the page.", announced as an alert. The table view still works.

## Sizes

Nodes have one size. The map shrinks to fit its container down to three quarters of its size, then scrolls.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Surface | `layer-01` |
| Nodes | `layer-02`, `layer-hover-02`, `layer-selected-02`, `border-strong-01` |
| Kind icon | `icon-primary` |
| Text | `text-primary`, `text-secondary` |
| Status | `support-success`, `support-warning`, `support-error` |
| Links and arrows | `border-strong-01` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

## Accessibility

- The map is a group named by its title, with the summary as its description. Each node is a button whose name gives the name, kind, status, detail and the services it calls and is called by.
- The map is one tab stop. The arrow keys follow the links: Right to a service it calls, Left to a caller, Up and Down within a column.
- Status is shown by an icon, a border and a line style, and is named in words ([QA-001]). Warning links are dashed, error links dotted.
- "View as table" lists every node with its status and links ([CMP-017]).

Keyboard:

| Key | Action |
|---|---|
| Right, Left | Move along a link to the nearest called or calling node |
| Up, Down | Move within a column |
| Home, End | Move to the first or last node |
| Enter, Space | Selects the node |

## Content

- The title names the problem: "Checkout slows down because payments time out".
- The detail line holds one or two measures, such as "96 rpm, p95 1.2 s".

## Related rules

- Status follows [FND-002] and [FND-008]: only warning and error states use status color. Icons: `Server`, `Database`, `Layers` and `Globe` for the node kinds; `CircleCheck`, `TriangleAlert` and `CircleX` for status ([FND-007]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-002]: CMP-002-button.md
[CMP-017]: CMP-017-data-table.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-053]: ../01-governance/GOV-004-decision-log.md#dec-053-trace-waterfall-and-service-map
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-007]: ../03-foundations/FND-007-icons.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
