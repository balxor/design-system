---
id: CMP-016
title: Loading indicators
version: 1.8.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.33.0, CON-003@1.10.1, FND-002@1.7.0, FND-004@1.13.0, FND-005@1.6.1, QA-001@1.6.0, FND-006@1.4.1]
related: [CMP-002, CON-002, DOC-004, ENG-002, FND-003, GOV-004, PAT-004, QA-002, REL-001]
---

# Loading indicators

## Purpose

Loading indicators show that the system is working. PAT-004 decides which indicator fits each expected wait.

Lifecycle status: Preview (CON-002), since GOV-004 DEC-018. The React component is exported with the `preview_` prefix (REL-001). The specification is complete and a React implementation exists in `@balxor/react`, tested in the Contracts overview pilot (GOV-004, DEC-016). The loading variant for a region or a page is in Labs as `Loading` in `@balxor/react/labs` until the review for Preview (GOV-004, DEC-063). The inventory in CMP-001 tracks the status.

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

One size. The component takes its height from its text and the spacing tokens (FND-004).

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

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

- Each indicator reports its state through `role="status"`, or `role="progressbar"` with a value (PAT-004).
- With reduced motion, the circle turns slowly or is replaced by a static mark with text (FND-006).

Keyboard:

| Key | Action |
|---|---|
| None | Indicators do not take focus. A cancel button next to them follows CMP-002. |

## Content

- Status text names what is loading: "Loading invoices" (DOC-004).

## Related rules

- Durations and the choice of indicator: PAT-004.
