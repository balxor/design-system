---
id: PAT-009
title: Notifications
version: 1.2.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-015@1.16.7, DOC-004@1.4.1, QA-001@1.8.0]
related: [CMP-014, CMP-020, CMP-027, CMP-037, FND-002, FND-007, GOV-004, PAT-002, PAT-004, PAT-006, PAT-008]
---

# Notifications

## Scope

A notification tells the user about a result, a change in status or a problem. This document sets which kind of notification to use and when. The component is [CMP-015] Notification; status in tables and lists uses the status indicator ([CMP-027]).

## Principles

1. Relevant: a notification concerns the user's task or the system they work on.
2. Timely: it appears when the event happens, and errors appear at once.
3. Useful: it says what happened and what the user can do next.
4. Rare: a notification that does not change what the user does is not sent. Frequent messages teach users to ignore them.

## Source

| Source | Examples | Placement |
|---|---|---|
| The user's action | A form saved, an upload failed, a record not found | Next to where the user is working: inline, or a toast after a page or drawer closes ([PAT-002]) |
| The system | Connection lost, maintenance planned, a report ready, a session about to expire | A toast, or a page-level inline notification at the top of the content |

## Status

| Status | Use | Color and icon |
|---|---|---|
| Info | Information that helps but needs no action | `support-info`, Info |
| Success | A task finished as expected | `support-success`, CircleCheck |
| Warning | An action may have an unwanted result, or something needs attention soon | `support-warning`, TriangleAlert |
| Error | A failure; the user may be blocked until it is fixed | `support-error`, CircleX |

Color is never the only signal: every notification has an icon and a title that states the status ([FND-002], [FND-007]).

## Choosing a type

| Type | Use | Duration |
|---|---|---|
| Inline | Feedback in the place it concerns, such as a form error summary ([PAT-006]). | Stays until resolved or closed. |
| Toast | A short message not tied to one place on the page. | Closes after about five seconds. A toast with an action stays until closed. |
| Banner | A message for every user about the whole product: planned maintenance, a degraded service, an outage. | Stays until the event ends. Planned events can be closed; an outage cannot. |
| Actionable | Inline or toast with one action of up to two words, such as "Undo" or "Retry". | Stays until the user acts or closes it. |
| Callout | Information that is part of the page content, such as a limit that applies to a form. | Always shown; cannot be closed. |
| Modal ([PAT-008]) | A critical error that blocks the task and needs a decision. | Stays until the user decides. |

A message about one page or one record stays an inline notification on that page; the banner is only for events that affect the whole product. Only one banner is shown at a time; when two events overlap, the one with the higher status is shown.

## Notification panel

Notifications that concern one user, such as an alert assigned to them, a finished export or a report that is ready, are also kept in the notification panel ([CMP-037]) in the UI shell header. The panel lets the user find a notification after its toast has closed or when it arrived while they were on another page.

- A notification goes to the panel only when the user can act on it or asked for it. System messages for everyone go in the banner, not the panel.
- The unread count counts notifications, not events: a burst of related alerts is one notification with a count in its title.
- Opening an item marks it as read and goes to the page it concerns.

## Rules

- Keep the message to two lines inline and three lines in a toast. Toasts stack with the newest on top and keep a fixed width.
- Do not cover content with an inline notification.
- An error message states what happened, why if known, and how to fix it ([DOC-004]).
- Do not use a toast for an error the user must fix; use inline, so the message stays while they work.

## Accessibility

- Notifications are announced: errors with an assertive live region, other statuses with a polite one ([QA-001]).
- A toast does not take focus. An actionable notification can be reached with the keyboard, and its action stays available until the user closes it, so the time limit never removes it.

## Verification

- Every notification in a flow has a status icon, a title and a next step where one exists.
- No error is shown only as a toast that closes by itself.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-015]: ../10-components/CMP-015-notification.md
[CMP-027]: ../10-components/CMP-027-status-indicator.md
[CMP-037]: ../10-components/CMP-037-notification-panel.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-007]: ../03-foundations/FND-007-icons.md
[PAT-002]: PAT-002-save-and-collection-patterns.md
[PAT-006]: PAT-006-forms.md
[PAT-008]: PAT-008-dialogs.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
