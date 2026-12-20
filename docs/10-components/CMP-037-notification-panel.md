---
id: CMP-037
title: Notification panel
version: 1.2.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CMP-014@2.11.0, CMP-015@1.16.7, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, PAT-009@1.2.7, QA-001@1.6.1]
related: [CMP-027, CON-002, CON-004, DOC-004, FND-003, FND-007, GOV-004, QA-002, REL-001]
---

# Notification panel

## Purpose

The notification panel keeps the recent notifications that concern the user, such as an alert assigned to them or a finished report, so they can find a notification after its toast has closed or when it arrived while they were on another page. It opens from a button in the UI shell header ([CMP-014]). When to send a notification follows [PAT-009].

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-042]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Header button with a bell icon
2. Unread count badge
3. Panel title, "Notifications"
4. "Mark all as read"
5. Notification items: status icon, title, description, time, unread dot
6. "View all notifications" link

## Variants

One variant. The panel opens below the header on the right. At the `sm` breakpoint it takes the full width of the screen ([FND-004]).

## States

- Closed, with or without unread notifications
- Open
- Empty: "No notifications. New alerts and updates appear here."
- Item hover and focus
- Unread item: semibold title and a dot

## Sizes

One size. The panel is `width-overlay-sm` wide and at most the height of the screen below the header; the list scrolls.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Header button: icon, hover, open | `icon-primary`, `layer-hover-01`, `layer-01` |
| Unread count badge | `support-error`, `text-inverse` |
| Panel and dividers | `layer-01`, `border-subtle-01` |
| Title and text | `text-primary`, `text-secondary` |
| Status icons | `support-error`, `support-warning`, `icon-on-warning`, `support-success`, `support-info` |
| Unread dot | `interactive` |
| "Mark all as read" and "View all notifications" | `link-primary`, `link-primary-hover` |
| Focus | `focus` |
| Badge and dot shape | `radius-full` |
| Type | `heading-compact-02`, `body-compact-01`, `label-01` |

## Accessibility

- The header button has the name "Notifications, 3 unread", so the count is read without the badge. It has `aria-expanded`.
- The panel is a non-modal dialog named by its title. It takes focus when it opens.
- An unread item starts with the hidden text "Unread" for screen readers, so unread is not shown by weight and color alone ([QA-001]).
- A new notification does not open the panel. It is announced by the toast or inline notification that reports it ([PAT-009]).

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Opens or closes the panel from the header button; opens an item |
| Tab | Moves through "Mark all as read", the items and "View all notifications" |
| Escape | Closes the panel and returns focus to the header button |

A click outside the panel closes it.

## Content

- The title says what happened and to what: "Critical alert: credential dumping on host-sample-01".
- The time is relative for the last day ("5 min ago") and a date after that.
- The panel lists recent notifications only. The full history is a page, linked from "View all notifications".

## Related rules

- Which events send a notification and their status follows [PAT-009]. Severity of security alerts uses the scale in [CMP-027].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-014]: CMP-014-ui-shell.md
[CMP-027]: CMP-027-status-indicator.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-009]: ../09-patterns/PAT-009-notifications.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
