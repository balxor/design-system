---
id: QA-004
title: Design brief and delivery gate
version: 2.1.4
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [QA-003@2.1.1, QA-002@1.17.1, DOC-004@1.4.1]
related: [CON-001, CON-002, FND-003, FND-004, FND-005, FND-006, GOV-001, GOV-004, PAT-001, PAT-002, PAT-003, PAT-004, PAT-005]
---

# Design brief and delivery gate

## Purpose

This document defines how the direction for a product or page is set before design starts, and how work is checked against [QA-003] before it is merged, promoted or released.

## Design brief

Each DTrust product has one design brief file, `DESIGN.md`, in the root of its repository. The design brief holds the product's direction. The design system holds the rules and the tokens. The brief never redefines a token; it selects among the options the system offers.

The brief contains:

| Section | Content |
|---|---|
| Audience | The roles that use the product, their main tasks and how often they use it. The roles are the basis for role presets ([PAT-002]), and frequent use is the basis for the keyboard shortcuts the product offers ([PAT-005]). |
| Screen types | The kinds of screens the product has, such as dashboard, form, settings or editor, the page template each uses ([PAT-001]) and its control size ([FND-004]). |
| Theme | The light theme and dark theme the product uses ([FND-003]), and whether users can switch. |
| Type set | Productive, expressive, or the split between them ([FND-005]). |
| Direction levels | The three levels below, with a reason for each. |
| Accepted exceptions | Exceptions approved under [QA-003], with their reason. |

### Direction levels

| Level | 1 (calm) | 2 (balanced) | 3 (bold) |
|---|---|---|---|
| Energy: visual contrast and emphasis | Neutral surfaces, one accent; emphasis type only for key figures ([FND-005]) | Clear focal areas; overview page titles may also use emphasis type | Strong contrast and large display type |
| Rhythm: variation in composition | Uniform, predictable structure | Some variation between sections | Asymmetric, varied composition |
| Motion: amount of animation ([FND-006]) | Productive style only | Adds the expressive moments listed in [FND-006] | Coordinated sequences; requires a decision record ([GOV-004]) |

Product screens default to Energy 1, Rhythm 1, Motion 1. A brief records the levels in one line, for example `Levels: energy 1 / rhythm 2 / motion 1`.

When a page or component specification starts, the designer writes one line that states how the brief applies: `Screen: <screen type> for <role>, size <control size>, levels <energy/rhythm/motion>`. A product without a brief labels its work `draft without direction` and uses levels 1/1/1 until the brief exists.

### Conflicts

When a brief asks for something that breaks a [QA-003] rule, the designer raises it with the brief owner. The owner keeps it with a recorded exception or removes it. A hard gate rule always wins.

## Delivery gate

The delivery gate is a pass or fail report attached to every pull request that changes something a user sees, and to every promotion to Preview or Stable ([CON-002]). Any fail blocks the merge or promotion.

| Block | Pass condition |
|---|---|
| 1. Hard gate | No breach of [DQ-01] to [DQ-10]. Each item lists its evidence. |
| 2. Purpose gate | Every technique in [DQ-11] to [DQ-21] that the change uses has its reason in the specification. A missing reason is a fail. |
| 3. Direction | The screen line and the levels are stated; the screen has one focal point, one accent and one primary action; emphasis and motion match the energy and motion levels. |
| 4. Quality lock | No unresolved breach of [DQ-22] to [DQ-30], or each breach is listed as a finding with an owner. |
| 5. Writing | Interface text and documentation meet [DOC-004]. |
| 6. AI features | For a change to an AI feature, every principle in the AI feature review passes. |

### AI feature review

Each principle is marked pass or fail. A principle that does not apply is marked not applicable with a reason. One fail blocks the merge or release.

| Principle | Pass condition |
|---|---|
| Transparent | Every AI element has the AI label and the AI notice, sources are named, and each entry point states the scope of the feature ([PAT-003]). |
| Expectations set | Capabilities and limits are stated at entry points. Status, unavailability and error messages name the step or the reason. |
| Overreliance prevented | Output is shown as a proposal, uncertainty is stated, and output that changes records is reviewed before it is applied. |
| User in control | Actions that change data ask for confirmation, can be undone where possible, and the settings that control the feature are easy to find. |
| Agent activation and autonomy | The interface shows when an agent turns on, its triggers, its access, its permitted actions and its autonomy level. A plan of several steps shows an intent preview, and the user can approve or reject each action the level does not delegate. Not applicable when the feature has no agent. |
| Feedback | Feedback controls offer the risk categories and state which data is sent. |
| Output evaluated | The evaluation results for the release are attached ([QA-002]). |

The reviewer uses the risk categories in [PAT-003] to look for problems the conditions do not name.

A full report is required for new components, new patterns, new pages and redesigns. A change limited to one part of one component may use a scoped report that covers only the rules the change can affect, and states which rules were left out and why.

### Required evidence

Verification follows the pull request tests in [QA-002] and adds these steps:

1. Build and run the changed story or page. Record that the browser console shows no errors.
2. Operate every control at a desktop width and at a 320px width, in the default theme and one dark theme. Record each result as one line: control, action, outcome. Example: `Save button: submits the form, shows the success notification, no console error`.
3. Operate the change with the keyboard only, including its shortcuts and, on products with a command palette, running the changed action from the palette ([PAT-005]).
4. Check the empty, loading and error states, including the loading state at the expected duration of each changed action and the dismiss and reopen paths of onboarding elements ([PAT-004]).
5. A static design that cannot be run is checked by inspection and labeled `verified by inspection only`.

## Audit mode

An audit reviews existing work without changing it.

1. The auditor lists findings in a numbered file `audits/audit-NNN-YYYY-MM-DD.md` in the audited repository.
2. Each finding cites the [QA-003] rule ID and gives a one-line reason. Priority follows the tier: hard gate high, purpose gate medium, quality lock low.
3. Nothing is changed until the owner of the audited work approves specific finding numbers.
4. Approved findings are fixed through the normal contribution process ([CON-001]).

The core team audits each Stable component once a year and each product extension before it is accepted ([GOV-001]).

<!-- link targets: written by scripts/doctrace.py links -->

[CON-001]: ../02-contribution/CON-001-contribution-model.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DQ-01]: QA-003-design-quality-rules.md#dq-01
[DQ-10]: QA-003-design-quality-rules.md#dq-10
[DQ-11]: QA-003-design-quality-rules.md#dq-11
[DQ-21]: QA-003-design-quality-rules.md#dq-21
[DQ-22]: QA-003-design-quality-rules.md#dq-22
[DQ-30]: QA-003-design-quality-rules.md#dq-30
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[FND-006]: ../03-foundations/FND-006-motion.md
[GOV-001]: ../01-governance/GOV-001-operating-model.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-002]: QA-002-testing-strategy.md
[QA-003]: QA-003-design-quality-rules.md
