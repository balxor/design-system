---
id: CMP-017
title: Data table
version: 1.14.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@3.0.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.8.0]
related: [CMP-006, CMP-009, CMP-013, CMP-023, CON-002, ENG-002, FND-003, GOV-004, PAT-002, PAT-004, QA-002, QA-003, REL-001]
---

# Data table

## Purpose

A data table shows records in rows and columns so that the user can scan, compare and act on them. [PAT-002] decides between a list, a table and a data grid.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The selectable, expandable, filterable and paginated variants, column settings and the sticky header are in Preview as `preview_DataTableAdvanced` ([GOV-004], [DEC-059]). Columns that the user arranges, virtual rows, grouped and nested rows, and editing in cells were added to it with [DEC-068], and pinned rows with [DEC-081]. The inventory in [CMP-001] tracks the status.

## Anatomy

1. Title and description (optional)
2. Toolbar: search, filters, batch actions, settings
3. Header row with sort controls
4. Rows, with optional expansion, selection checkbox and pin button
5. Row actions (overflow menu)
6. Pagination

## Variants

| Variant | Use |
|---|---|
| Default | Read and sort. |
| Selectable | Rows with checkboxes and batch actions. |
| Expandable | Rows that open to show detail. |
| Filterable | A search field in the toolbar filters the rows; the status region says how many match. |
| With column settings | The user shows or hides columns. Columns the record cannot be read without stay shown. An icon button at the end of the toolbar opens the settings. Its name and tooltip are "Columns". On a narrow page the settings open to the side where they fit. |
| Paginated | Pagination ([CMP-013]) below the rows, for more rows than fit one screen. |
| Sticky header | The rows scroll inside a fixed height and the header stays visible, for tables inside a dashboard widget. |
| Resizable columns | The user drags the edge of a column header, or moves it with the arrow keys. The last column takes the space that is left. |
| Columns in another order | The user moves columns up or down in the column settings. |
| Pinned columns | Columns at the start of the table stay in view while the others scroll sideways. The product pins them, or the user does in the column settings. |
| Pinned rows | A star button at the start of each row lets the user pin the rows they follow, such as an alert under watch. A pinned row has a gold star. Pinned rows can come first, at each level and in each group, in the sort order. The product keeps the pinned rows or lets the table keep them. Pinning a row does not select it. |
| Virtual rows | For thousands of rows in a fixed height. Only the rows in view are in the page. Every row has the same height. |
| Grouped | Rows with the same value in one column are placed under a heading with the number of rows. Each group can be collapsed. |
| Nested | A row opens to show the rows below it, such as the interfaces of a device, in the same columns. |
| Editable cells | The user changes a value in the cell, as text, a number or a choice from a list. For frequent editing of many cells, [PAT-002] calls for a data grid. |
| With saved views | A view selector above the toolbar ([PAT-002]). |

## States

- Row hover
- Row selected
- Row pinned
- Sorted column, ascending or descending
- Group or nested row open, or closed
- Cell being edited, and cell with a value that cannot be saved
- Loading (skeleton rows)
- Empty
- Error

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens. Row heights. A dense table may also use an extra small row of 24px, only on data screens where the user compares many rows.

When the table is wider than its container, as on the small breakpoint ([FND-004]), the table scrolls horizontally inside the data table. The title, description and toolbar stay at the container width, and the page does not scroll sideways. On the small breakpoint pinned columns scroll with the others, because they would cover them.

When columns can be resized or pinned, and with virtual rows, each column has a fixed width: 160px unless the product sets another, and from 64px to 960px when the user changes it. A value that does not fit is cut off with an ellipsis and shown in full in a tooltip.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Table background, header | `layer-01`, `layer-accent-01` |
| Row hover, selected | `layer-hover-01`, `layer-selected-01` |
| Row borders | `border-subtle-01` |
| Text | `text-primary`, `text-secondary` |
| Sort and row icons | `icon-primary`, `icon-secondary` |
| Selected row marker | `border-interactive` |
| Selected row hover | `layer-selected-hover-01` |
| Group heading | `layer-accent-01`, `text-secondary` |
| Column edge | `border-strong-01`, `focus` |
| Pinned column in the column settings | `background-selected` |
| Pin button of a row, unpinned and pinned | `icon-secondary`, `data-table-pin-stroke`, `data-table-pin-fill` |
| Editable cell, field and error | `field-hover-02`, `field-02`, `support-error`, `text-error` |
| Batch action bar | `background-brand`, `button-primary`, `button-primary-hover`, `text-on-color`, `focus-inverse` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `heading-compact-01`, `body-compact-01` |

## Accessibility

- Built on the native `table` element with `th` headers and a caption or accessible name.
- The column header (`th`) of the sorted column holds `aria-sort`. The sort control inside the header is a button.
- Batch action results are announced through a status region.
- Each row checkbox is named after the row, such as "Select host-sample-01". The header checkbox selects every row that matches the search, on all pages, and is mixed when only some are selected. The number selected is announced.
- When a row is selected, the batch action bar replaces the toolbar. It is a region named "Batch actions" and ends with Cancel, which clears the selection.
- The expand button is named after the row ("Show details of host-sample-01"), holds `aria-expanded` and controls the detail row below it.
- A table with a sticky header, or with columns of a fixed width, is a scrollable region that takes focus, so it scrolls by keyboard.
- The pin button of a row is a toggle button named after the row, such as "Pin host-sample-01", with `aria-pressed`. The product can give the name in another language. A pinned or unpinned row is announced. The button fills the control cell, 48px wide and as tall as the row.
- The edge of a resizable column is a `separator` named after the column, with its width as the value.
- In the column settings, each button names its column, such as "Move Host up". The new position is announced and focus stays on the button.
- With virtual rows, `aria-rowcount` and `aria-rowindex` give the length of the whole table and the position of each row. The row that holds focus stays in the page when it scrolls out of view.
- The button of a group or of a nested row holds `aria-expanded`. A nested row gives its level in hidden text.
- An editable cell is a button that gives the value and the action: "40, edit CPU of host-sample-01". After saving or canceling, focus returns to it and the change is announced. An error is announced, and the field stays open.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the toolbar, the headers and the row controls in order |
| Enter, Space | Sorts by the focused header, or activates a row control |
| Left, Right on a column edge | Makes the column 16px narrower or wider |
| Home, End on a column edge | Sets the smallest or largest width |
| Enter in a cell field | Saves the value. Leaving the field also saves it. |
| Esc in a cell field | Closes the field without saving |

## Content

- Column headers are short nouns. Units go in the header: "Value (IDR)".
- Numbers are right-aligned, with their header; text is left-aligned.

## Related rules

- Empty, loading and error states follow [QA-003] [DQ-04] and [PAT-004]. Saved views: [PAT-002].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-013]: CMP-013-pagination.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[DEC-081]: ../01-governance/GOV-004-decision-log.md#dec-081-pinned-rows-in-the-data-table-and-avatar-colors
[DQ-04]: ../04-quality/QA-003-design-quality-rules.md#dq-04
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
