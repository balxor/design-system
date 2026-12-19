---
id: CMP-048
title: Service map
version: 1.5.4
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.35.0, CMP-017@1.12.4, CON-003@1.10.3, FND-008@1.4.1, PAT-001@1.5.0, QA-001@1.6.0]
related: [CMP-002, CMP-036, CMP-047, CON-002, CON-004, DOC-004, ENG-002, FND-002, FND-003, FND-004, FND-007, GOV-004, QA-002, REL-001]
---

# Service map

## Purpose

A service map shows the services of an application, the databases, queues and external services they use, and the calls between them, with the health of each. The user sees where a problem starts and which services it reaches. It follows the flow and topology template (PAT-001): nodes are laid out automatically by ELK, the layered algorithm of elkjs (ENG-002), from callers on the left to the services they call on the right. Links are routed with right angles and rounded corners.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-059. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037) or the Service health pilot (DEC-053). The inventory in CMP-001 tracks the status.

## Anatomy

1. Title, stating the insight, and the "View as table" button (CMP-002)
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

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Surface | `layer-01` |
| Nodes | `layer-02`, `layer-hover-02`, `layer-selected-02`, `border-strong-01` |
| Kind icon | `icon-primary` |
| Text | `text-primary`, `text-secondary` |
| Status | `support-success`, `support-warning`, `support-error` |
| Links and arrows | `border-strong-01` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

## Accessibility

- The map is a group named by its title, with the summary as its description. Each node is a button whose name gives the name, kind, status, detail and the services it calls and is called by.
- The map is one tab stop. The arrow keys follow the links: Right to a service it calls, Left to a caller, Up and Down within a column.
- Status is shown by an icon, a border and a line style, and is named in words (QA-001). Warning links are dashed, error links dotted.
- "View as table" lists every node with its status and links (CMP-017).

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

- Status follows FND-002 and FND-008: only warning and error states use status color. Icons: `Server`, `Database`, `Layers` and `Globe` for the node kinds; `CircleCheck`, `TriangleAlert` and `CircleX` for status (FND-007).
