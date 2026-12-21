---
id: CMP-060
title: Avatar and person
version: 1.2.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.8.0]
related: [CMP-014, CMP-026, CON-002, CON-004, DOC-004, FND-002, FND-003, FND-004, FND-005, FND-007, GOV-004, PAT-003, QA-002, REL-001]
---

# Avatar and person

## Purpose

An avatar stands for a person in a small space, such as the owner of a contract or the analyst assigned to an alert. A person is an avatar with the name next to it. The user menu in the header has its own avatar ([CMP-014]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Circle with a photo, or with the first letters of the first two words of the name
2. Name
3. Detail, such as the role or the team (optional)
4. Button with the number of people not shown, in a group

## Variants

| Variant | Use |
|---|---|
| Person | Default. The avatar with the name, and a detail or a link when needed. Used wherever there is space for the name. |
| Avatar | The circle alone, where the name is close by or the space is small. |
| Group | Up to three avatars, then a button such as "+2" that opens the list of everyone. |
| Unassigned | A dashed circle with a person icon and the text "Unassigned". |
| Purple or gold initials | The initials on a purple fill mark the signed in user. The purple is the DTrust brand purple of the brand mark, an identity color and not an interactive one. The initials on a gold fill mark a featured person, such as the owner of a pinned record. Neutral is the default. The color never shows status ([FND-002]). |

## States

- Photo
- Initials, when there is no photo or the photo does not load
- Unassigned
- Group list open

## Sizes

sm (24px), md (32px) and lg (48px), from the spacing scale ([FND-004]). Tables and lists use sm.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Circle | `layer-accent-01`; `avatar-background-purple` for purple, `background-brand-accent` for gold |
| Initials and name | `text-primary`; `avatar-color-purple` on purple, `text-on-brand-accent` on gold |
| Detail and "Unassigned" | `text-secondary` |
| Unassigned circle and icon | `border-strong-01`, `icon-secondary` |
| Group button | `border-strong-01`, `layer-hover-01` |
| Group list | `layer-01`, `shadow-01` |
| Focus | `focus` |
| Type | `label-01`, `body-compact-01` |

## Accessibility

- An avatar alone is an image named by the full name of the person. Next to the name it is hidden from assistive technology, so the name is read once ([QA-001]).
- The group is named, for example "Assigned to incident 1042". Its button is named by the number of people not shown and the total.
- The initials are a help for the eye. Two people can have the same initials, so a page never depends on them alone.

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Opens and closes the list of the group |
| Esc | Closes the list and returns focus to the button |

## Content

- Use the full name as the organization writes it.
- "Unassigned" is the only text for work without an owner.

## Related rules

- All avatars have the same neutral color. A color per person would look like a status ([FND-002]).
- An AI agent is not shown as a person and has no avatar. It is named as an agent, with the AI label ([CMP-026], [PAT-003]).
- A presence state, such as online or away, is not part of the component.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-014]: CMP-014-ui-shell.md
[CMP-026]: CMP-026-ai-label.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
