---
id: CMP-015
title: Notification
version: 1.16.3
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.34.0, CON-003@1.10.2, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-037, CON-002, ENG-002, FND-001, FND-003, FND-007, GOV-004, PAT-002, PAT-004, PAT-009, QA-002, REL-001]
---

# Notification

## Purpose

A notification tells the user the result of an action, a change in the system or a problem that needs attention.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The toast variant is in Preview as `preview_ToastProvider` and `preview_useToast` (GOV-004, DEC-059). The inventory in CMP-001 tracks the status.

## Anatomy

1. Status icon
2. Title
3. Message
4. Action (optional)
5. Close button

## Variants

| Variant | Use |
|---|---|
| Inline | Inside the page or form, next to the content it concerns. Stays until it is closed or resolved. |
| Toast | Appears at the edge of the screen and closes after about five seconds unless it contains an action. |
| Actionable | Inline or toast with a button, such as "Undo" or "Retry". The button has a border and no fill. On hover and press it fills with a darker tint of the status color, so it matches the notification. |
| Callout | A message inside content that does not close. |
| Banner | One message for every user, across the full width below the header and on every page: planned maintenance, a degraded service, an outage. Info, warning or error only. One banner at a time. The status border is on the bottom edge. Added by GOV-004 DEC-039; in Preview since DEC-042, exported as `preview_Banner`. |

## States

- Error
- Warning
- Success
- Information

## Sizes

One size. The component takes its height from its text and the spacing tokens (FND-004).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Background per status | `notification-background-error`, `notification-background-warning`, `notification-background-success`, `notification-background-info` |
| Left border and icon per status | `support-error`, `support-warning`, `support-success`, `support-info`; the warning icon also uses `icon-on-warning` (FND-007) |
| Action button: border, label and disabled label | `notification-action-tertiary-inverse`, `notification-action-tertiary-inverse-text`, `notification-action-tertiary-inverse-text-on-color-disabled` |
| Action button hover and active, per status, a tint of the status color in light themes | `notification-action-tertiary-inverse-hover-<status>`, `notification-action-tertiary-inverse-active-<status>` |
| Close button hover | `notification-action-hover` |
| Text | `text-primary` |
| Focus | `focus` |
| Corner radius | `radius-none`, so the status border on the left stays straight |
| Toast shadow | `shadow-01` |
| Toast caption | `text-secondary` |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

The `notification-*` tokens are component tokens (FND-001) in `tokens/components/notification.json`. Only this component uses them.

## Accessibility

- Inline notifications use `role="status"`; errors use `role="alert"`.
- A toast is never the only path to an action; the same action is available elsewhere.
- A toast stays open while it has focus or the pointer is over it.
- Toasts appear in a region named "Notifications" at the top end of the screen, below the header, three at most. The region holds one status and one alert live region, so each toast is announced once, with its kind and title. An error toast and a toast with an action stay until they are closed. The close button is named after the toast.
- A banner uses `role="alert"` for an outage and `role="status"` otherwise. A banner about an outage has no close button and stays until the outage ends.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves to the action and the close button |
| Esc | Closes a toast that has focus |

## Content

- The title states the result: "Contract saved". The message says what the user can do next.
- Status is never shown by color alone: each status has its own icon (QA-001).

## Related rules

- Save confirmation follows PAT-002. Notifications about background work follow PAT-004.
- Recent notifications are kept in the notification panel (CMP-037). When to use each variant follows PAT-009.
