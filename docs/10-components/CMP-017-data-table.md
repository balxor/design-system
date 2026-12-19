---
id: CMP-017
title: Data table
version: 1.12.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CON-003@1.10.1, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0]
related: [CMP-006, CMP-009, CMP-013, CMP-023, CON-002, ENG-002, FND-003, GOV-004, PAT-002, PAT-004, QA-002, QA-003, REL-001]
---

# Data table

## Purpose

A data table shows records in rows and columns so that the user can scan, compare and act on them. PAT-002 decides between a list, a table and a data grid.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The selectable, expandable, filterable and paginated variants, column settings and the sticky header are in Preview as `preview_DataTableAdvanced` (GOV-004, DEC-059). The inventory in CMP-001 tracks the status.

## Anatomy

1. Title and description (optional)
2. Toolbar: search, filters, batch actions, settings
3. Header row with sort controls
4. Rows, with optional selection checkbox and expansion
5. Row actions (overflow menu)
6. Pagination

## Variants

| Variant | Use |
|---|---|
| Default | Read and sort. |
| Selectable | Rows with checkboxes and batch actions. |
| Expandable | Rows that open to show detail. |
| Filterable | A search field in the toolbar filters the rows; the status region says how many match. |
| With column settings | The user shows or hides columns. Columns the record cannot be read without stay shown. |
| Paginated | Pagination (CMP-013) below the rows, for more rows than fit one screen. |
| Sticky header | The rows scroll inside a fixed height and the header stays visible, for tables inside a dashboard widget. |
| With saved views | A view selector above the toolbar (PAT-002). |

## States

- Row hover
- Row selected
- Sorted column, ascending or descending
- Loading (skeleton rows)
- Empty
- Error

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes (FND-004). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens. Row heights. A dense table may also use an extra small row of 24px, only on data screens where the user compares many rows.

When the table is wider than its container, as on the small breakpoint (FND-004), the table scrolls horizontally inside the data table. The title, description and toolbar stay at the container width, and the page does not scroll sideways.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Table background, header | `layer-01`, `layer-accent-01` |
| Row hover, selected | `layer-hover-01`, `layer-selected-01` |
| Row borders | `border-subtle-01` |
| Text | `text-primary`, `text-secondary` |
| Sort and row icons | `icon-primary`, `icon-secondary` |
| Selected row marker | `border-interactive` |
| Selected row hover | `layer-selected-hover-01` |
| Batch action bar | `background-brand`, `button-primary`, `button-primary-hover`, `text-on-color`, `focus-inverse` |
| Focus | `focus` |
| Corner radius | `radius-none` (FND-004) |
| Type | `heading-compact-01`, `body-compact-01` |

## Accessibility

- Built on the native `table` element with `th` headers and a caption or accessible name.
- The column header (`th`) of the sorted column holds `aria-sort`. The sort control inside the header is a button.
- Batch action results are announced through a status region.
- Each row checkbox is named after the row, such as "Select host-sample-01". The header checkbox selects every row that matches the search, on all pages, and is mixed when only some are selected. The number selected is announced.
- When a row is selected, the batch action bar replaces the toolbar. It is a region named "Batch actions" and ends with Cancel, which clears the selection.
- The expand button is named after the row ("Show details of host-sample-01"), holds `aria-expanded` and controls the detail row below it.
- A table with a sticky header is a scrollable region that takes focus, so it scrolls by keyboard.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the toolbar, the headers and the row controls in order |
| Enter, Space | Sorts by the focused header, or activates a row control |

## Content

- Column headers are short nouns. Units go in the header: "Value (IDR)".
- Numbers are right-aligned; text is left-aligned.

## Related rules

- Empty, loading and error states follow QA-003 DQ-04 and PAT-004. Saved views: PAT-002.
