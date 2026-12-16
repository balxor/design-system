---
id: CMP-020
title: Modal
version: 1.7.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-16
depends_on: [CMP-001@2.32.0, CON-003@1.10.0, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.0, QA-001@1.6.0, FND-006@1.4.0]
related: [CON-002, FND-003, GOV-004, PAT-008, QA-002, REL-001]
---

# Modal

## Purpose

A modal is a dialog that blocks the page until the user completes or cancels a short task, or confirms a decision.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-044. The React component is exported with the `preview_` prefix (REL-001), tested in the Security overview pilot (DEC-037). The inventory in CMP-001 tracks the status.

## Anatomy

1. Overlay
2. Container
3. Header: title, optional label, close button
4. Body
5. Footer with one to three buttons

## Variants

| Variant | Use |
|---|---|
| Passive | Information only, with a close button. |
| Transactional | A short task with Cancel and a primary action. |
| Danger | Confirms a destructive action with a danger button. |

## States

- Open
- Closed
- Loading (the primary button shows inline loading)

## Sizes

| Size | Value |
|---|---|
| xs | Extra small |
| sm | Small |
| md | Medium |
| lg | Large |

Modal widths follow the grid (FND-004): extra small for confirmations, large for complex content.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Overlay | `overlay` |
| Container | `layer-01` |
| Shadow | `shadow-02` |
| Title and body text | `text-primary`, `text-secondary` |
| Close icon | `icon-primary` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Motion: open, close | `duration-moderate-02`, `easing-entrance-expressive`, `easing-exit-productive` |
| Type | `heading-03`, `body-01` |

## Accessibility

- Follows the WAI-ARIA dialog pattern: `role="dialog"`, `aria-modal="true"` and a name from the title.
- Focus moves into the modal when it opens and returns to the opener when it closes (QA-001).
- Focus stays inside the modal while it is open.

Keyboard:

| Key | Action |
|---|---|
| Esc | Closes the modal without saving |
| Tab, Shift+Tab | Moves through controls inside the modal |
| Enter | Runs the focused button |

## Content

- The title states the task or the question: "Delete 3 contracts?"
- The primary button repeats the verb of the title: "Delete".

## Related rules

- Opening a primary dialog is one of the expressive moments in FND-006.
