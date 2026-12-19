---
id: CMP-003
title: Link
version: 1.7.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.36.0, CON-003@1.10.3, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-002, CON-002, DOC-004, ENG-002, FND-003, GOV-004, PAT-003, QA-002, REL-001]
---

# Link

## Purpose

A link moves the user to another page, section or resource. An action that changes data is a button (CMP-002).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The inventory in CMP-001 tracks the status.

## Anatomy

1. Link text
2. Icon (optional), for a link that opens outside the product

## Variants

| Variant | Use |
|---|---|
| Inline | Inside a sentence. Always underlined. |
| Standalone | On its own line, such as "View billing history". Underlined on hover. |

## States

- Enabled
- Hover
- Active
- Focus
- Visited, only where the user benefits from knowing a page was opened
- Disabled, only when the destination is temporarily unavailable

## Sizes

One size. The component takes its height from its text and the spacing tokens (FND-004).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Text, hover, visited | `link-primary`, `link-primary-hover`, `link-visited` |
| Secondary and inverse links | `link-secondary`, `link-inverse`, `link-inverse-hover` |
| Disabled | `text-disabled` |
| Focus | `focus` |
| Type | `body-01`, or the type token of the surrounding text |

## Accessibility

- Built on the native `a` element with an `href`.
- A link that opens a new window says so in its text or accessible name.

Keyboard:

| Key | Action |
|---|---|
| Enter | Follows the link |
| Tab | Moves focus to the next link or control |

## Content

- Link text names the destination or the action: "View billing history", not "click here" (DOC-004).

## Related rules

- Links in AI answers that lead to sources follow PAT-003.
