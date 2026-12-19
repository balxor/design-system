---
id: CMP-005
title: Select and dropdown
version: 1.12.5
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.38.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-007, CON-002, ENG-002, FND-003, GOV-004, PAT-002, QA-002, REL-001]
---

# Select and dropdown

## Purpose

A select or dropdown lets the user choose one option from a list. A combo box adds typing to filter the list. A multiselect allows several options.

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-018]. The React component is exported with the `preview_` prefix ([REL-001]). The combo box and multiselect variants are in Preview as `preview_ComboBox` and `preview_MultiSelect` ([GOV-004], [DEC-059]). The component was tested in the Contracts overview pilot ([DEC-016]). The dropdown variant is in Preview as `preview_Dropdown` ([GOV-004], [DEC-064]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label
2. Field with the selected value
3. Chevron icon
4. Option list
5. Helper text or error message

## Variants

| Variant | Use |
|---|---|
| Select | The native element. Default for forms and mobile. |
| Dropdown | A custom list for options that need icons or descriptions. The field shows the icon and the name of the selected option. |
| Combo box | A dropdown with a text filter, for more than about 20 options. |
| Multiselect | Several options. The field shows the number of selected options, with a button that clears them. The list stays open while the user selects. A filterable multiselect adds a text filter. |

## States

- Enabled
- Hover
- Focus
- Open
- Selected option
- Error
- Warning
- Disabled
- Read-only

## Sizes

| Size | Height | Token |
|---|---|---|
| sm | 32px | `control-size-sm` |
| md | 40px | `control-size-md` |
| lg | 48px | `control-size-lg` |

Heights are control sizes ([FND-004]). `md` is the default. `lg` is for forms on public-facing screens and touch use; `sm` is for dense data screens.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Field background, hover | `field-01`, `field-02`, `field-hover-01`, `field-hover-02` |
| Bottom border | `border-strong-01`, `border-strong-02` |
| Option list surface, hover, selected | `layer-01`, `layer-hover-01`, `layer-selected-01` |
| List shadow | `shadow-01` |
| Text | `text-primary`, `text-secondary`, `text-placeholder` |
| Chevron, checkmark and option icon | `icon-primary` |
| Multiselect checkbox mark and count | `icon-inverse`, `background-inverse`, `background-inverse-hover`, `text-inverse` |
| Option description | `text-helper`, `helper-text-01` |
| Error | `support-error`, `text-error` |
| Disabled | `text-disabled`, `icon-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `label-01`, `body-compact-01` |

## Accessibility

- The select variant uses the native `select` element.
- Dropdown and combo box follow the WAI-ARIA combobox pattern ([QA-001]).
- Multiselect announces each change and the number of selected options. Its list has `aria-multiselectable`.
- The combo box filters on the option text and its description, such as an IP address, and says "No options match." when nothing matches.
- Disabled options are skipped by the arrow keys.
- The open list does not take focus; the active option is shown with `aria-activedescendant`.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space, Alt+Down | Opens the list |
| Up, Down | Moves through options |
| Home, End | Moves to the first or last option in a dropdown |
| Enter | Selects the option and closes the list. In a multiselect, selects or clears the option and keeps the list open. |
| Space | In a multiselect without filter, selects or clears the option |
| Esc | Closes the list without changing the value. In a closed combo box, clears the value. |
| Typing | Moves to the first option that starts with the typed text, or filters in a combo box |

## Content

- Options use sentence case, in an order the user expects: by frequency, by sequence or alphabetically.
- A choice of two or three options uses radio buttons ([CMP-007]) when there is space.

## Related rules

- The saved view selector uses the dropdown variant ([PAT-002]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-007]: CMP-007-radio-button.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DEC-064]: ../01-governance/GOV-004-decision-log.md#dec-064-the-specified-variants-move-to-preview-and-version-030
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
