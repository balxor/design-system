---
id: PAT-011
title: Overflow content
version: 1.1.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [DOC-004@1.4.1, QA-001@1.7.0]
related: [CMP-012, CMP-013, CMP-017, CMP-022, CMP-023, CMP-033, CMP-035, GOV-004, PAT-004]
---

# Overflow content

## Scope

Content overflows when it is longer than the space it has: a long name in a table cell, a long path, a description of several paragraphs or a list of many items. This document sets how such content is shortened and how the user gets the full content back.

## Methods

| Method | Use |
|---|---|
| Truncation with an ellipsis | Text on one line: names in tables and lists, breadcrumbs, long links and paths. |
| Line clamp | Descriptions of several lines, shortened to a fixed number of lines with an ellipsis. |
| Show more | A large amount of content, such as a long description or a multi-line code snippet ([CMP-033]). The button reveals the rest in place; Show less hides it again. |
| Load more | A long list where loading everything at once is slow. Follows the loading rules in [PAT-004]. |
| Overflow menu | Actions or items that do not fit, such as breadcrumb levels ([CMP-012]) or extra row actions in a table ([CMP-023]). |
| Scroll | Tables and code inside a fixed container scroll in their own area ([CMP-017]). |

## Truncation

| Position | Use | Example |
|---|---|---|
| End | The start identifies the item. Default. | `Quarterly revenue report for...` |
| Middle | Items share a start or an end, such as file names, paths and IDs. | `prod-eu-west-1...-db-replica` |
| Start | The end identifies the item, such as the last part of a path. | `.../services/billing/config.yaml` |

- An ellipsis replaces at least three characters. If fewer would be hidden, show the full text.
- Truncated text shows its full value in a tooltip on hover and on keyboard focus ([CMP-022]), and the full value stays in the accessible name.
- Do not truncate page titles, headings, field labels, error and validation messages, notifications or the content of buttons. Let them wrap instead; shorten the text itself when it is too long ([DOC-004]).
- Do not use fades or gradients to signal hidden content. Use Show more, which is visible and works with the keyboard.

## Accessibility

- Show more and Show less are buttons with `aria-expanded`, and focus stays on the button after it is used.
- After Load more, focus moves to the first new item ([QA-001]).

## Verification

- At 375px width and at 200% zoom, no label, heading or message is cut off, and every truncated value can be read in full.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-012]: ../10-components/CMP-012-breadcrumb.md
[CMP-017]: ../10-components/CMP-017-data-table.md
[CMP-022]: ../10-components/CMP-022-popover.md
[CMP-023]: ../10-components/CMP-023-menu.md
[CMP-033]: ../10-components/CMP-033-code-snippet.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[PAT-004]: PAT-004-wait-and-onboarding-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
