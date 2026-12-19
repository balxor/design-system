---
id: CMP-049
title: Network topology
version: 1.3.4
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.35.0, CMP-017@1.12.4, CMP-048@1.5.4, CON-003@1.10.3, FND-008@1.4.1, PAT-001@1.5.0, QA-001@1.6.0]
related: [CMP-002, CMP-040, CON-002, CON-004, DOC-004, ENG-002, FND-002, FND-003, FND-004, FND-007, GOV-004, QA-002, REL-001]
---

# Network topology

## Purpose

A network topology shows the devices of a network and the links between them, with the health of each device and how much of each link is in use. The user finds a device that is down, a link that is full, and what depends on them. It follows the flow and topology template (PAT-001) and shares its drawing, keyboard model and table view with the service map (CMP-048).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-059. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037) or the Service health pilot (DEC-053). The inventory in CMP-001 tracks the status.

## Anatomy

1. Title, stating the insight, and the "View as table" button (CMP-002)
2. Devices in tiers from left to right, such as internet, firewall, router, core switch and hosts: kind icon, name, one line of detail, status icon
3. Links without direction, with the share of capacity in use
4. Status of devices and links: border and line style, and an icon on devices

## Variants

| Variant | Use |
|---|---|
| Default | The only variant. Device kinds are internet, firewall, router, switch, server, workstation and access point. |

## States

- Default
- Device hovered or focused: its links and linked devices stay in full color, the rest fade to 30%
- Device selected
- Device status: normal, warning, error, unknown
- Link status from utilization: normal, warning from 70% and error from 90% by default; the product may set other limits
- Table view
- Laying out: as in the service map (CMP-048). ELK keeps each device in the tier the product gives it.

## Sizes

Devices have one size. The topology shrinks to fit its container down to three quarters of its size, then scrolls.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Surface | `layer-01` |
| Devices | `layer-02`, `layer-hover-02`, `layer-selected-02`, `border-strong-01` |
| Kind icon | `icon-primary` |
| Text | `text-primary`, `text-secondary` |
| Status | `support-success`, `support-warning`, `support-error` |
| Links | `border-strong-01` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

## Accessibility

- The topology is a group named by its title, with the summary as its description. Each device is a button whose name gives the name, kind, status, detail and the devices it is connected to.
- The arrow keys follow the links: Right to a connected device in the next tier, Left to one in the tier before, Up and Down within a tier.
- Utilization is written on the link, and the link style changes at the limits, so color is not the only sign (QA-001).
- "View as table" lists every device with its status and connections (CMP-017).

Keyboard:

| Key | Action |
|---|---|
| Right, Left | Move along a link to the nearest connected device |
| Up, Down | Move within a tier |
| Home, End | Move to the first or last device |
| Enter, Space | Selects the device |

## Content

- The product places devices in tiers that match how its users think of the network, such as edge, core and access.
- Utilization is a whole percent, such as "93% used". The meter (CMP-040) shows the utilization of one link over time.

## Related rules

- Icons: `Cloud`, `BrickWall`, `Router`, `Network`, `Server`, `Monitor` and `Wifi` for the device kinds (FND-007).
