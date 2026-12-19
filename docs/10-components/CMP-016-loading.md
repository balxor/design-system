---
id: CMP-016
title: Loading indicators
version: 1.8.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.38.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1, FND-006@1.4.4]
related: [CMP-002, CON-002, DOC-004, ENG-002, FND-003, GOV-004, PAT-004, QA-002, REL-001]
---

# Loading indicators

## Purpose

Loading indicators show that the system is working. [PAT-004] decides which indicator fits each expected wait.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The component was tested in the Contracts overview pilot ([DEC-016]). The loading variant for a region or a page is in Preview as `preview_Loading` ([GOV-004], [DEC-064]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Loading: a turning circle, small or large
2. Inline loading: a small circle and status text next to a control
3. Skeleton: placeholder shapes in the layout of the content
4. Progress bar: a bar, a label and status text

## Variants

| Variant | Use |
|---|---|
| Loading | A wait for a region or a page. It stands alone, or covers a region or the page while the old content stays in place. The covered region has `aria-busy`. |
| Inline loading | A wait after one control, such as a save button. |
| Skeleton | The first load of a view. |
| Progress bar | Waits over three seconds, determinate or indeterminate. |

## States

- Active
- Finished (inline loading shows a success mark)
- Error (inline loading and progress bar)

## Sizes

One size. The component takes its height from its text and the spacing tokens ([FND-004]).

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Circle and progress | `interactive`, `border-subtle-01` |
| Skeleton | `skeleton-background`, `skeleton-element` |
| Status text | `text-secondary`, `text-helper`, and `text-primary` over a cover |
| Cover | `background` |
| Error | `support-error`, `text-error` |
| Success mark | `support-success` |
| Motion | `duration-slow-02`, `easing-standard-productive` |
| Type | `label-01`, `helper-text-01` |

## Accessibility

- Each indicator reports its state through `role="status"`, or `role="progressbar"` with a value ([PAT-004]).
- With reduced motion, the circle turns slowly or is replaced by a static mark with text ([FND-006]).

Keyboard:

| Key | Action |
|---|---|
| None | Indicators do not take focus. A cancel button next to them follows [CMP-002]. |

## Content

- Status text names what is loading: "Loading invoices" ([DOC-004]).

## Related rules

- Durations and the choice of indicator: [PAT-004].

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-002]: CMP-002-button.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-064]: ../01-governance/GOV-004-decision-log.md#dec-064-the-specified-variants-move-to-preview-and-version-030
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-006]: ../03-foundations/FND-006-motion.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
