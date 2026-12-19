---
id: CMP-009
title: Search
version: 1.9.4
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.37.0, CON-003@1.10.3, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-025, CON-002, ENG-002, FND-003, GOV-004, PAT-004, QA-002, REL-001]
---

# Search

## Purpose

A search field filters a list or finds content by text. Search across the product and commands use the command palette (CMP-025).

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The expandable variant was added to the component in Preview with GOV-004 DEC-063. The inventory in CMP-001 tracks the status.

## Anatomy

1. Magnifier icon
2. Field
3. Clear button, when the field has text

## Variants

| Variant | Use |
|---|---|
| Persistent | Always visible above a list or table. |
| Expandable | An icon button that opens the field, for toolbars. The field stays open while it has text, and closes when focus leaves it empty. |

## States

- Enabled
- Hover
- Focus
- Filled
- Disabled

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes (FND-004). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Field background, hover | `field-01`, `field-hover-01` |
| Bottom border | `border-strong-01` |
| Icon and clear button | `icon-secondary`, `icon-primary` |
| Text | `text-primary`, `text-placeholder` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `body-compact-01` |

## Accessibility

- Built on `input type="search"` inside an element with `role="search"`.
- The field has an accessible name such as "Search contracts".
- The button of the expandable variant has the name of the field. Opening moves focus into the field, and Esc in the empty field returns it to the button.
- The number of results is announced through a status region (QA-001).

Keyboard:

| Key | Action |
|---|---|
| Esc | Clears the field, or closes an empty expandable search |
| Enter | Runs the search when results do not update while typing |

## Content

- Placeholder text says what can be searched: "Search contracts by name or counterparty".

## Related rules

- A search with no results follows the empty state rules in PAT-004.
