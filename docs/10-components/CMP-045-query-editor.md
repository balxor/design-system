---
id: CMP-045
title: Query editor
version: 1.2.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.40.0, CMP-002@1.8.7, CMP-004@1.11.5, CON-003@1.10.4, PAT-007@1.2.0, QA-001@1.6.1]
related: [CMP-005, CMP-009, CMP-017, CMP-018, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, FND-007, GOV-004, QA-002, QA-003, REL-001]
---

# Query editor

## Purpose

A query editor lets the user filter large sets of records, such as alerts, logs or traces, with a written query: field names with values, free text, and the operators AND, OR and NOT. It is for users who know the data and need conditions that a search field ([CMP-009]) and filter controls ([PAT-007]) cannot express. Pages that offer a query editor also keep the simple search and filters for other users.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-059]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Field with a search icon; the query wraps to more lines when it is long
3. Highlighted query: field names, values, operators and problems
4. Suggestion list
5. Run button ([CMP-002])
6. Helper text, which names the fields, or the error message

## Syntax

| Part | Example | Meaning |
|---|---|---|
| Field and value | `severity:critical` | The field contains the value. |
| Quoted value | `rule:"Credential dumping"` | A value with spaces. |
| Free text | `host-sample` | Any field contains the text. |
| AND | `severity:high AND host:host-sample-01` | Both conditions. Conditions next to each other also mean AND. |
| OR | `status:503 OR status:500` | Either condition. |
| NOT | `NOT status:Contained` | The condition is false. |
| Parentheses | `level:error AND (service:a OR service:b)` | Groups conditions. |

NOT applies first, then AND, then OR. Operators are written in capitals.

## Variants

| Variant | Use |
|---|---|
| Default | The run button is secondary, so the page keeps one primary action ([QA-003] [DQ-26]). |
| Query page | When running queries is the main task of the page, the run button is primary. |

## States

- Empty, with recent queries offered on focus
- Typing, with suggestions for field names, operators and the known values of a field
- Invalid: the problem is underlined in the query and described below the field
- Disabled

## Sizes

One size: `md`.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Field background, hover and border | `field-01`, `field-hover-01`, `border-strong-01` |
| Query text and caret | `text-primary`, `text-placeholder` |
| Field names | `link-primary` |
| Operators and parentheses | `text-secondary` |
| Problem in the query | `text-error`, `support-error` |
| Search icon | `icon-secondary` |
| Text selection | `highlight` |
| Suggestion list | `layer-01`, `layer-hover-01`, `layer-selected-01`, `shadow-01`, `text-helper` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `code-02`, `label-01`, `helper-text-01`, `heading-compact-01` |

## Accessibility

- The query is a multiline text field with `aria-autocomplete="list"`. The active suggestion is shown with `aria-activedescendant`, and the number of suggestions is announced.
- Highlighting is only visual. Problems are also stated in the error message, which is announced when the query runs.
- In forced colors mode the highlighted copy is hidden and the field shows plain text.

Keyboard:

| Key | Action |
|---|---|
| Up, Down | Move through suggestions |
| Tab, Enter with suggestions open | Accepts the suggestion |
| Enter | Runs the query |
| Shift and Enter | Adds a line |
| Ctrl and Down | Shows the suggestions again |
| Escape | Closes the suggestions |

## Content

- The helper text names the fields the user can query.
- Error messages say what to change, such as `Add a condition after AND.` or `Unknown field "hots". Fields: host, severity, status, rule.`
- The applied query is shown as a filter tag with the other filters ([PAT-007]), so the user can remove it.

## Related rules

- The product evaluates the query. The editor checks the syntax and the field names only.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-002]: CMP-002-button.md
[CMP-009]: CMP-009-search.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DQ-26]: ../04-quality/QA-003-design-quality-rules.md#dq-26
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
