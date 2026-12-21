---
id: FND-001
title: Token architecture
version: 1.5.2
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-21
depends_on: [DS-002@1.2.1, GOV-002@1.1.1]
related: [CMP-001, DOC-003, ENG-001, ENG-002, FND-002, FND-003, FND-004, FND-005, FND-006, GOV-004, QA-001, REL-001, REL-004]
---

# Token architecture

## Definition

A design token is a named value for a visual property: a color, a size, a font setting or a timing. Designers and engineers refer to the token name, never to the raw value. One token source, the `tokens/` folder of this repository, produces every output, so the specifications and the code always hold the same value.

## Tiers

DTrust uses three tiers: the palette, role-based tokens and component tokens.

| Tier | Purpose | Example name | Who may use it | Changes per theme |
|---|---|---|---|---|
| 1. Primitive | The raw scale: palette grades, the spacing scale, the type scale, durations and easing curves | `purple-70`, `neutral-10` | Only token definitions. Never components or products. | No |
| 2. Semantic | A role in the interface, mapped to a primitive per theme | `text-primary`, `layer-01`, `spacing-05` | Components, patterns, products | Color tokens yes; other categories no |
| 3. Component | A value used by exactly one component, mapped to a semantic or primitive token | `button-primary-hover`, `tag-background-blue` | Only the owning component | Yes, through the tokens it maps to |

The role of a semantic token never changes between themes. Only its value changes. For example, `text-secondary` is Neutral 70 in the White theme and Neutral 30 in the Gray 100 theme, and remains the secondary text color in both.

Component tokens are not global. A component that uses another component's token is a defect.

## Categories

| Category | Defined in | Themed |
|---|---|---|
| Color | [FND-002] | Yes ([FND-003]) |
| Spacing and layout | [FND-004] | No |
| Typography | [FND-005] | No |
| Motion | [FND-006] | No |
| Shape and elevation | [FND-004] | No |

## Naming convention

Semantic color tokens follow the pattern `<group>-<role>[-<variant>][-<state>][-<layer>]`. Examples: `border-subtle-01`, `layer-selected-hover-02`, `link-primary-hover`.

- Group: the interface element, such as `background`, `layer`, `field`, `border`, `text`, `link`, `icon`, `support`, `focus`.
- Role: the purpose within the group, such as `primary`, `secondary`, `subtle`, `strong`, `inverse`.
- State: `hover`, `active`, `selected`, `disabled`.
- Layer: `01`, `02`, `03` for the layer level the token sits on ([FND-002]).

Spacing tokens are numbered by step: `spacing-01` to `spacing-13`. Type tokens are named by use and set: `body-01`, `heading-compact-02`. Motion tokens are named by speed: `duration-fast-01`.

Extension component tokens carry the extension prefix, for example `<extension>-card-header-background`. An extension never defines a semantic token.

## Source files

| File | Tier | Content |
|---|---|---|
| `tokens/color/palette.json` | Primitive | Palette ramps ([FND-002]) |
| `tokens/color/themes/<theme>.json` | Semantic | Color values for one theme ([FND-003]) |
| `tokens/color/pairings.json` | None | Contrast pairings and their exceptions ([FND-002]) |
| `tokens/layout.json` | Semantic | Spacing, breakpoints, control sizes, shape and elevation ([FND-004]) |
| `tokens/type.json` | Semantic | Font families, weights and type tokens ([FND-005]) |
| `tokens/motion.json` | Semantic | Easing and duration ([FND-006]) |
| `tokens/components/<component>.json` | Component | Colors of one component, one group per theme ([CMP-001]) |

Each file names the foundation document or component specification it implements and pins that document's version in `$extensions.dtrust.document`, in the same way documents pin each other ([DOC-003]).

## Representation in each output

| Output | Format | Example |
|---|---|---|
| Token source | W3C Design Tokens Community Group (DTCG) JSON. Primitives are grouped by hue; semantic tokens use their full name as the key. | `{"text-primary": {"$type": "color", "$value": "{neutral.100}"}}` |
| CSS | Custom properties with the `dt` prefix. A type token becomes five properties, one per font setting. | `var(--dt-text-primary)`, `var(--dt-body-01-font-size)` |
| Sass | Variables. Color variables point to the CSS custom properties. | `$text-primary`, `$spacing-05` |
| JavaScript and TypeScript | Named exports with type declarations, plus a `themes` object with the resolved colors of each theme | `textPrimary`, `themes.g100.textPrimary` |
| Tailwind CSS | A Tailwind CSS v4 theme whose utilities read the CSS custom properties ([ENG-002]) | `bg-layer-01`, `p-05` |

Primitive tokens exist only in the token source, where semantic tokens refer to them. The outputs contain semantic tokens only, so a component cannot use a primitive (rule 1).

[ENG-001] describes how the source is built into each output. DTCG JSON is the single source; CSS custom properties, Sass and the other outputs are built from it.

## Rules

1. Components and products use semantic or component tokens only.
2. A new token needs a decision record ([GOV-002], [GOV-004]) that states why an existing token cannot be used.
3. Renaming or removing a token is a breaking change ([REL-001]). The old name is kept as a deprecated alias for at least one minor release before the next major release removes it ([REL-004]).
4. Changing a value is a minor change, provided every pairing in [QA-001] still passes.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-002]: FND-002-color-tokens.md
[FND-003]: FND-003-themes.md
[FND-004]: FND-004-spacing-and-layout.md
[FND-005]: FND-005-typography.md
[FND-006]: FND-006-motion.md
[GOV-002]: ../01-governance/GOV-002-governance-and-decision-rights.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
[REL-004]: ../06-release/REL-004-deprecation-and-migration.md
