---
id: CMP-055
title: Bottom drawer
version: 1.0.3
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-020, CMP-021, CMP-057, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-001, PAT-002, QA-002, REL-001]
---

# Bottom drawer

## Purpose

A bottom drawer opens at the lower edge of a work area and shows details of the selected item, such as a task in a schedule, while the area above stays usable. It suits wide content such as a table or a log. A side panel ([CMP-021]) suits a form or a list of properties.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-066]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Maintenance schedule pilot ([DEC-065]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Container at the lower edge of the work area
2. Resize handle
3. Header: title, summary (optional), actions (optional), collapse button, close button
4. Body, which scrolls on its own

## Variants

| Variant | Use |
|---|---|
| Default | The only variant. The drawer never blocks the page. A task that must be finished first uses a modal ([CMP-020]). |

## States

- Open
- Collapsed: only the header is visible
- Closed
- Handle hover and focus

## Sizes

The drawer takes the width of the work area. It opens at 25, 40 or 60 percent of the window height (`sm`, `md`, `lg`). The user can change the height between 15 and 75 percent.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Container | `layer-01`, `border-strong-01` |
| Shadow | `shadow-01` |
| Handle, handle hover | `border-strong-01`, `border-interactive` |
| Header line | `border-subtle-01` |
| Title, summary | `text-primary`, `text-secondary` |
| Button icon, hover | `icon-primary`, `layer-hover-01` |
| Focus | `focus` |
| Type | `heading-compact-01`, `body-compact-01` |

## Accessibility

- The drawer is a region named by its title. It is not a dialog, so focus is not kept inside.
- Focus moves to the title when the user opens the drawer, and not when the page starts with it open. When the drawer closes while focus is in it, focus returns to the control that opened it.
- The handle is a `separator` with its value in percent of the window height, and works with the keyboard.
- The collapse button has `aria-expanded`. The names of the buttons contain the title.

Keyboard:

| Key | Action |
|---|---|
| Esc | Closes the drawer when focus is in it |
| Up, Down | Makes the drawer higher or lower when the handle has focus |
| Home, End | Sets the lowest or highest height when the handle has focus |
| Tab | Moves through the handle, the header and the body |

## Content

- The title names the item: "Upgrade fw-sample-01". The summary is short and stays visible when the drawer is collapsed.

## Related rules

- The drawer is the last element of the work area and stays at the lower edge of the window. It does not cover the end of the content.
- Only one bottom drawer is open on a page. The Schedule template in [PAT-001] uses it. Unsaved changes follow [PAT-002].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-020]: CMP-020-modal.md
[CMP-021]: CMP-021-side-panel.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-065]: ../01-governance/GOV-004-decision-log.md#dec-065-six-components-for-page-structure-schedules-and-history
[DEC-066]: ../01-governance/GOV-004-decision-log.md#dec-066-the-page-structure-schedule-and-history-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
