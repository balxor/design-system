---
id: PAT-007
title: Filtering
version: 1.1.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [PAT-002@1.3.0, DOC-004@1.4.0, QA-001@1.6.0]
related: [CMP-005, CMP-006, CMP-007, CMP-009, CMP-017, CMP-018, CMP-021, CMP-054, FND-008, GOV-004, PAT-001, PAT-004, PAT-006]
---

# Filtering

## Scope

Filtering narrows a collection, such as a data table or a list of tiles, to the items that match chosen attributes. Search finds items by text (CMP-009); filtering and search work together on the same collection. Saved views, which store filters with sort order and columns, are in PAT-002.

## Selection methods

| Method | Behaves like | Components |
|---|---|---|
| Single selection | Radio buttons | Dropdown, inline dropdown or radio group (CMP-005, CMP-007) |
| Multiple selection in one category | Checkboxes | Multiselect dropdown or checkbox group (CMP-005, CMP-006) |
| Several categories | One group per category | A filter panel at the left of the collection or a filter bar above it. Categories are never nested inside a menu or dropdown. |

## When results update

| Update | Use when |
|---|---|
| Instant | The user filters one category, or the data returns in under one second. The collection updates after each selection. |
| Batch | The user sets several categories, or the data is slow to return. Results update when the user selects "Apply filters". |

A batch filter shows how many filters have changed and are not applied yet. Both methods show a loading state on the collection while results arrive (PAT-004).

## Filter state

- Filters in a category start either all cleared or all selected. All selected suits categories where the user usually removes one or two values; all cleared suits categories where the user usually looks for one value.
- Applied filters are shown above the collection as dismissible tags, one per value (CMP-018), with the number of results.
- When filters are hidden in a side panel or a dropdown, the control that opens them shows the number of applied filters and offers "Clear filters" without opening it.
- Each category has a way to clear its own filters, and "Clear all filters" resets every category to its starting state.
- Filters are kept in the page address, so a filtered view can be shared, bookmarked and restored with the browser's back button.

## No results

When the filters match nothing, the collection shows an empty state that says no items match the filters, lists the applied filters and offers "Clear all filters" (CMP-054, PAT-004, DOC-004).

## Accessibility

- Every filter control has a visible label and works with the keyboard (QA-001).
- A change in the number of results is announced to assistive technology without moving focus.
- Removing a filter tag moves focus to the next tag, or to the filter control when no tag is left.

## Verification

- Applied filters are visible on the collection, can be cleared one by one and all at once, and survive a page reload.
- The empty state after filtering offers a way back to results.
