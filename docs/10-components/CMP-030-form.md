---
id: CMP-030
title: Form
version: 1.3.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-002, CMP-004, CMP-015, CMP-020, CMP-021, CON-002, DOC-004, FND-003, GOV-004, PAT-002, PAT-006, PAT-010, QA-002, QA-004, REL-001]
---

# Form

## Purpose

The form component lays out fields, group headings, the error summary and the commit actions with the spacing and alignment in [PAT-006]. It holds no data of its own; each field is its own component.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-042]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Form heading and optional description
2. Error summary, an inline notification shown after a failed submit ([CMP-015])
3. Field groups, each with a group heading and optional description
4. Fields
5. Commit actions ([CMP-002], [PAT-002])

## Variants

| Variant | Use |
|---|---|
| Page | A form that fills a page. Actions at the bottom, primary first on the left. |
| Panel | A form in a side panel ([CMP-021]). Actions pinned to the bottom, full width, primary on the right. |
| Dialog | A short form in a modal ([CMP-020]). Actions at the bottom, full width, primary on the right. |

## States

- Default
- Submitting: the primary action shows inline loading and the fields are read-only
- Error: the error summary is shown and focus moves to it
- Saved: the result follows the save feedback in [PAT-002]

## Sizes

One size. The form takes its spacing from the spacing tokens ([FND-004]); the fields take the control size set for the screen type ([QA-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Heading and description | `text-primary`, `text-secondary` |
| Group heading | `text-primary` |
| Divider between groups | `border-subtle-01` |
| Field spacing | `spacing-06` |
| Group spacing | `spacing-08` |
| Type | `heading-03`, `heading-compact-02`, `heading-compact-01`, `body-compact-01` |

## Accessibility

- Built on the native `form` element. Each field group is a `fieldset` with a `legend`.
- The error summary links to each field with an error, and each field references its error message with `aria-describedby`.
- The form can be submitted with Enter from a single-line field.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through fields and actions in reading order |
| Enter | Submits the form from a single-line field |

## Content

- Group headings name the topic in a few words. Commit labels follow [PAT-002].

## Related rules

- Layout, validation and long forms follow [PAT-006].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-002]: CMP-002-button.md
[CMP-015]: CMP-015-notification.md
[CMP-020]: CMP-020-modal.md
[CMP-021]: CMP-021-side-panel.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
