---
id: CMP-065
title: Guided tip
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-020, CMP-022, CMP-064, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, GOV-004, PAT-004, PAT-008, QA-002, REL-001]
---

# Guided tip

## Purpose

A guided tip points to a part of the page and says what the user can do there. Several tips make a short tour. It is the "Orient" goal of the onboarding pattern ([PAT-004]). An explanation that is always available is a toggletip ([CMP-022]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Frame around the part of the page that the tip describes
2. Title
3. Text
4. Close button
5. Step count, when there are several tips
6. Back, and Next or Done

## Variants

| Variant | Use |
|---|---|
| Tour | Two to five tips, with a step count. |
| One tip | A single tip with the button "Done", for one new feature. |

## States

- Open at a step
- Part of the page not found: the tip stands at the lower right corner and has no frame

## Sizes

One width, 320px (`width-overlay-sm`). On a narrower screen it keeps a margin to the edges.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Background and edge | `layer-01`, `border-strong-01`, `shadow-01` |
| Frame | `border-interactive` |
| Title and text | `text-primary` |
| Step count | `text-secondary` |
| Close button | `icon-primary`, `layer-hover-01` |
| Focus | `focus` |
| Type | `heading-compact-01`, `body-01`, `label-01` |

## Accessibility

- A tip is a dialog that does not block the page: the user can work while it is open ([QA-001]).
- Focus moves to the tip at every step, so its title and text are read. When the tips close, focus returns to the control that opened them.
- The frame is hidden from assistive technology. The text names the part of the page in words.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the buttons of the tip |
| Esc | Closes the tips |

## Content

- The title says what the user can do: "Create a rule".
- The text has one or two sentences and does not say "click here".

## Related rules

- Tips open when the user asks for them, or once at the first use of a feature. They are offered again from the help menu or the page ([PAT-004]).
- The tip stands below the part it describes, or above it or beside it when there is no space. It does not cover that part.
- One tour is open at a time, and not together with a modal ([PAT-008]).
- `onClose` says whether the user finished the tips or closed them. The product records both and does not open the tips again by itself.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-022]: CMP-022-popover.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-008]: ../09-patterns/PAT-008-dialogs.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
