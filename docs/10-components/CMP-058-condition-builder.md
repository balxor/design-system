---
id: CMP-058
title: Condition builder
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.6.1]
related: [CMP-002, CMP-004, CMP-005, CMP-029, CMP-045, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-006, PAT-007, QA-002, REL-001]
---

# Condition builder

## Purpose

A condition builder lets a user define when something happens, such as when an alert is created, without writing a query. Each condition has a field, an operator and a value. A user who knows the query language uses the query editor ([CMP-045]), and a quick filter on one page follows [PAT-007].

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Match setting: all conditions or any condition
3. Condition: field, operator, value and a remove button
4. Word between two conditions: "and" or "or"
5. Group: conditions with their own match setting (optional)
6. Buttons that add a condition or a group
7. Summary: the conditions as one sentence

## Variants

| Variant | Use |
|---|---|
| Flat | One list of conditions (`maxDepth` 0). For filters and for rules with one match setting. |
| With groups | Default. One level of groups inside the list. Two levels are possible, for products that import existing rules. More levels are hard to read and are not available. |

## States

- Default
- No conditions
- Condition without a value, shown as an error only after the user tries to save
- Disabled

## Sizes

Controls have the `sm` size (32px). From the `md` breakpoint, the three parts of a condition stand in one row. Below it they stand under each other.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Label and summary | `text-primary` |
| Field labels, joining word, empty text | `text-secondary` |
| Group and summary background | `layer-01` |
| Edge of a group | `border-strong-01` |
| Fields inside a group | `field-02` |
| Remove button | `icon-primary`, `icon-disabled`, `layer-hover-01` |
| Disabled add buttons | `text-disabled` |
| Focus | `focus` |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

## Accessibility

- The component is a `fieldset` named by its label. Every condition and every group is a named group: "Condition 2", "Group 3", "Condition 3.1" ([QA-001]).
- Every field keeps its label. The labels are visible on the first condition of a list and hidden from view on the next ones, where they remain available to assistive technology.
- After a condition is added, focus moves to its field. After a condition is removed, focus moves to the add button of the same group.
- The summary is a status region, so a change is announced.
- The match setting is text between the conditions as well as a field, so the logic does not depend on color or on indentation.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the fields and buttons in reading order |
| Arrow keys, Enter, Space | Work as in the select and the dropdown ([CMP-005]) |

## Content

- The label is the start of a sentence that the conditions complete: "Create an alert when".
- Field names are the names that the product shows elsewhere, not the names in the database.
- The unit of a number is part of the label of the value: "Value (%)".

## Related rules

- The product supplies the fields, with a type: text, number or a fixed list of values. The operators follow from the type.
- `countIncomplete` returns the number of conditions without a value. The product saves only when it is zero, and sets `showErrors` when the user tries to save before that ([PAT-006]).
- `describeConditions` returns the summary text, for a read-only view or a list of rules.
- The component returns data, not a query. The server turns the data into a query and checks every field, operator and value again, because a browser can send any data.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-005]: CMP-005-select.md
[CMP-045]: CMP-045-query-editor.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
