---
id: CMP-008
title: Toggle
version: 1.4.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.38.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-006, CON-002, FND-003, GOV-004, PAT-003, PAT-010, QA-002, REL-001]
---

# Toggle

## Purpose

A toggle switches a setting on or off, and the change takes effect at once. A choice that is saved with a form uses a checkbox ([CMP-006]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-042]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Track
2. Handle
3. Label
4. State text, "On" or "Off" (optional)

## Variants

| Variant | Use |
|---|---|
| Default | With label and state text. |
| Small | For dense settings lists, without state text. |

## States

- Off
- On
- Hover
- Focus
- Disabled
- Read-only

## Sizes

| Size | Value |
|---|---|
| sm | 16px |
| md | 24px |

Track heights. The toggle has its own two sizes; they are not control sizes.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Track off and on | `toggle-off`, `support-success` |
| Handle | `icon-on-color` |
| Label and state text | `text-secondary`, `text-primary` |
| Disabled | `button-disabled`, `text-disabled` |
| Focus | `focus` |
| Corner radius | `radius-full` |
| Type | `label-01`, `body-compact-01` |

## Accessibility

- Built on a `button` with `role="switch"` and `aria-checked`.
- The label names the setting, not the state.

Keyboard:

| Key | Action |
|---|---|
| Space, Enter | Switches the setting |
| Tab | Moves to the next control |

## Content

- The label names what the toggle controls: "Email notifications".

## Related rules

- Agent autonomy is not a toggle; it uses a select or a content switcher ([PAT-003]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-006]: CMP-006-checkbox.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
