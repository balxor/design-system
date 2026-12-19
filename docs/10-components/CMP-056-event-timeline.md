---
id: CMP-056
title: Event timeline
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.35.0, CON-003@1.10.3, QA-001@1.6.0]
related: [CMP-027, CMP-036, CMP-046, CON-002, CON-004, DOC-004, FND-002, FND-003, FND-004, FND-005, FND-006, GOV-004, QA-002, REL-001]
---

# Event timeline

## Purpose

An event timeline shows what happened to one object, in order: the history of an incident, a change or a device. A log (CMP-046) shows raw messages, and a chart (CMP-036) shows measurements over time.

Lifecycle status: Preview candidate (CON-002), since GOV-004 DEC-065. The React component is exported from `@balxor/react/labs` (REL-001) and used in the Maintenance schedule pilot (GOV-004, DEC-065). The inventory in CMP-001 tracks the status.

## Anatomy

1. Day heading (optional)
2. Marker: a status icon, or a dot for an event without a result
3. Line between events
4. Title
5. Time and actor, on one line below the title
6. Description (optional)
7. Details behind a button (optional)

## Variants

| Variant | Use |
|---|---|
| List | Events of one day, or with a full date in the time. |
| By day | Events of one day stand under one heading. |

## States

- Default
- Details shown or hidden
- Button hover and focus

## Sizes

One size. The time starts at the same edge in every event, so times can be compared down the list.

## Tokens

Color tokens resolve in every theme (FND-003). The token check compares this table with the token source (QA-002).

| Part | Tokens |
|---|---|
| Status icons | `support-error`, `support-warning`, `icon-on-warning`, `support-success`, `support-info` |
| Dot | `icon-secondary` |
| Line | `border-strong-01` |
| Title | `text-primary` |
| Time, actor and description | `text-secondary` |
| Details button, hover | `link-primary`, `link-primary-hover` |
| Focus | `focus` |
| Dot shape | `radius-full` (FND-004) |
| Motion: chevron | `duration-fast-01`, `easing-standard-productive` |
| Type | `heading-compact-01`, `body-compact-01`, `label-01` |

## Accessibility

- The timeline is a named group. The events of each day are an ordered list named by the day.
- The status is also given as a word, such as "Error" (QA-001).
- The time is a `time` element with a value for machines when the product gives one.
- The name of the details button contains the title of its event.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the details buttons and links |
| Enter, Space | Shows or hides the details |

## Content

- The title says what happened in the past tense: "Host isolated". The actor is a person, a rule or a system.
- Days and times follow DOC-004. All times on a page use one time zone, which the page names.

## Related rules

- The product chooses the order and keeps it on every page: oldest first for an incident that is read as a story, newest first for a history that is checked for the last change.
- A long history loads in parts with a button below the list, not while the user scrolls.
