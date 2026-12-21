---
id: CMP-020
title: Modal
version: 1.9.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@2.1.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0, FND-006@1.4.4]
related: [CON-002, FND-003, GOV-004, PAT-008, QA-002, REL-001]
---

# Modal

## Purpose

A modal is a dialog that blocks the page until the user completes or cancels a short task, or confirms a decision.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-044]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Overlay
2. Container
3. Header: title, optional label, close button
4. Body
5. Footer with one to three buttons that share its width. Each button is 64px tall, with its label at the start and centered vertically.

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
| xs | 320px |
| sm | 480px |
| md | 640px |
| lg | 960px |

Largest widths, from the overlay width tokens ([FND-004]). On a narrower screen the modal takes the width of the screen. Use `xs` for confirmations and `lg` for complex content.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Overlay | `overlay` |
| Container | `layer-01` |
| Shadow | `shadow-02` |
| Title and body text | `text-primary`, `text-secondary` |
| Close icon | `icon-primary` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Motion: open, close | `duration-moderate-02`, `easing-entrance-expressive`, `easing-exit-productive` |
| Type | `heading-03`, `body-01` |

## Accessibility

- Follows the WAI-ARIA dialog pattern: `role="dialog"`, `aria-modal="true"` and a name from the title.
- Focus moves into the modal when it opens and returns to the opener when it closes ([QA-001]).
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

- Opening a primary dialog is one of the expressive moments in [FND-006].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-044]: ../01-governance/GOV-004-decision-log.md#dec-044-seven-overlay-and-navigation-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-006]: ../03-foundations/FND-006-motion.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
