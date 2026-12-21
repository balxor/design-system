---
id: PAT-004
title: Wait and onboarding patterns
version: 1.5.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [DOC-004@1.4.1, QA-001@1.8.0, FND-006@1.4.4]
related: [CMP-054, CMP-064, CMP-065, CON-003, FND-007, PAT-002, PAT-003, QA-003, QA-004]
---

# Wait and onboarding patterns

## Scope

This document defines what a DTrust product shows while the user waits for a result, and how a product introduces itself or a feature to a user. The components come from the core packages: loading, inline loading, skeleton, progress bar, notification, toggletip, empty state, guided tip and setup checklist. Feedback after a save is defined in [PAT-002]. A wait for an AI response follows this document and [PAT-003].

## Wait

### Indicator by expected duration

| Expected wait | What the interface shows |
|---|---|
| Under 1 second | No indicator. The result appears in place. |
| 1 to 3 seconds | Inline loading next to the control that started the action, or a skeleton where content is loading into a page for the first time. |
| Over 3 seconds | A progress bar with status text that names the current step. The bar is determinate when the system can measure progress and indeterminate when it cannot. |
| Work that continues after the user leaves the page | A notification when the work starts, and a second notification with the result and a link to it when the work ends. The user can keep working in the meantime. |

The expected duration is set in the design specification for each action, from a measurement or an estimate marked as such.

### Rules

1. Each action has one indicator, placed at the control or area the action affects. An action that affects one area does not show a full-page indicator.
2. A determinate progress bar never moves backward and does not stay at 100% while work continues.
3. Status text names what is happening: "Loading invoices", "Uploading 3 of 12 files". When the system has a reliable estimate of the remaining time, the text states it.
4. A skeleton matches the layout of the content it replaces. It is used for the first load of a view, not for refreshing data that is already on screen.
5. Indicators report their state to assistive technology through a status region (`role="status"`) without moving focus ([QA-001]).
6. The user can cancel a wait longer than 3 seconds when the action can be stopped safely.
7. When the work fails or exceeds its time limit, the indicator is replaced by an error message that states what failed, why, if known, and what the user can do ([DOC-004]).
8. Indicators use the motion tokens and respect reduced motion settings ([FND-006]). Progress indicators are the only endless animation allowed ([QA-003] [DQ-18]).

## Onboarding

Onboarding is the guidance a product shows on first use, after a significant change, or when a user opens a feature for the first time.

### Rules

1. Guidance appears where and when the user needs the feature. A product does not run a tour of every area at first sign-in.
2. Every onboarding element can be skipped or dismissed, and dismissing it does not block the task.
3. One onboarding element is visible at a time, and it does not cover the control it describes. A modal is used only for a welcome that asks the user to make a choice, such as a starting template or a role, which selects the role preset ([PAT-002]).
4. The text states what the user can do afterward, how many steps it takes and how long it takes.
5. Dismissed guidance stays available from the help menu or the page's information area.
6. The product records a dismissal per user and does not show the same guidance again.
7. A product uses one set of onboarding components and the same wording for the same purpose across its pages.

### Goals and components

| Goal | Component and content |
|---|---|
| Welcome | A first sign-in panel: the product name, what it does and one action to begin. |
| Orient | Guided tips ([CMP-065]): a sequence that points to key areas, with a step count and a close action on each. |
| Notify | A notification or dismissible banner that announces a change and links to its release note. |
| Explain | A toggletip next to a concept, or an empty state at the point of use. |
| Take action | An empty state ([CMP-054]), or a setup checklist ([CMP-064]) that shows which steps are complete. |

### Empty states

An empty state is the first thing a user sees in a new view, so it does the work of onboarding at the point of use. The component is [CMP-054].

1. The text states why the view is empty and the action that fills it ([DOC-004], [QA-003] [DQ-04]).
2. One illustration or one 32px icon ([FND-007]) may show what the view will contain ([QA-003] [DQ-17]).
3. When the user adds the first item, the item may enter with the expressive moment for it in [FND-006].

## Verification

The delivery gate evidence ([QA-004]) includes the loading state of each changed action at its expected duration, the error state when the work fails, and the dismiss and reopen paths of each onboarding element. The design specification shows these states ([CON-003]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-054]: ../10-components/CMP-054-empty-state.md
[CMP-064]: ../10-components/CMP-064-setup-checklist.md
[CMP-065]: ../10-components/CMP-065-guided-tip.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DQ-04]: ../04-quality/QA-003-design-quality-rules.md#dq-04
[DQ-17]: ../04-quality/QA-003-design-quality-rules.md#dq-17
[DQ-18]: ../04-quality/QA-003-design-quality-rules.md#dq-18
[FND-006]: ../03-foundations/FND-006-motion.md
[FND-007]: ../03-foundations/FND-007-icons.md
[PAT-002]: PAT-002-save-and-collection-patterns.md
[PAT-003]: PAT-003-ai-interaction-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
