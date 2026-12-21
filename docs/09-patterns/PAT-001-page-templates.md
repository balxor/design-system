---
id: PAT-001
title: Page templates
version: 1.5.2
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CON-002@1.5.1, FND-004@1.14.0, QA-003@2.2.0]
related: [CMP-010, CMP-021, CMP-052, CMP-053, CMP-055, CMP-057, CMP-071, CON-003, ENG-002, FND-008, PAT-002, PAT-004, PAT-005, QA-004, REL-001]
---

# Page templates

## Definition

A page template is a complete page structure for a recurring user goal. It fixes the regions of the page, the components allowed in each region, the required elements and the allowed configurations. Product teams build pages by choosing a template and filling its regions. Page templates are the third asset type in [CON-002], after components and patterns, and follow the same lifecycle.

## Choosing a template

Before choosing, the designer states the user goal, the use cases and the data density of the page. The category follows from what the user does on the page.

| Category | User reads | User creates or edits | User goal |
|---|---|---|---|
| Overview | Yes | No | See the state of a business process and decide what needs attention next. |
| Detail | Yes | No | Understand one object (a person, a contract, a device, a task) and move to related or peer objects. |
| Transactional | No | Yes | Create or update one or more objects so that a business action can proceed. |

## Catalog

Each template has a default control size ([FND-004]). A product may raise it to `lg` for public-facing or touch layouts in its design brief ([QA-004]).

| Category | Template | Use when | Control size |
|---|---|---|---|
| Overview | Dashboard landing | The user needs a prioritized summary of business status: a score summary at the top and one to five panels below. Charts follow [FND-008]. | `md` |
| Overview | Welcome | A flow needs an introduction that points to the most important information and actions. At most one primary and one secondary action. | `lg` |
| Detail | General overview | Read-only attributes of one object, with related collections. The simplest detail template. | `md` |
| Detail | Item overview | Key information about the object stays visible in a side panel while the user works in the main area. | `md` |
| Detail | Foldout | An object overview plus two to eight panels, each for one category of related information. | `md` |
| Detail | Flow and topology | Nodes and links of a process, network or system, laid out automatically ([ENG-002] supporting libraries), with a detail drawer for the selected node. | `md` |
| Transactional | Create and edit | An object with many attributes. Sections are revealed progressively, using tabs ([CMP-010]) or anchor navigation ([CMP-053]) for long forms. | `md` |
| Transactional | Guided process | A complex process split into 2 to 25 steps, with a step overview, step status, and the option to save and resume. | `md` |
| Transactional | Data management | Large data collections edited as part of a transaction, with detail drawers. | `sm` |
| Transactional | Schedule | Work planned and tracked on a Gantt schedule ([CMP-057]) with a detail drawer ([CMP-021]) and a bottom drawer ([CMP-055]). An event calendar ([CMP-071]) shows the same work by day. | `sm` |
| Transactional | Collection detail | A list on one side and the selected item's details on the other, with actions on the item. | `md` |
| Transactional | Create and edit drawer | A short create or edit task that opens over the current page so the user keeps context. Sizes small, medium, large and extra large. | `md` |

Only overview templates use emphasis type and the overview expressive moment ([QA-003] [DQ-18], [DQ-19]).

A new template enters through Discovery in [CON-002]. It must show a user goal that no existing template serves.

## Layout type

Each template states which layout types from [FND-004] it supports: edge to edge, full width or fixed width. Templates with canvases, Gantt charts or diagrams use edge to edge. Templates with data grids and dense tables use full width. Templates dominated by text or forms use fixed width.

## Template specification

Every page template has a specification with these sections. The specification is part of the definition of done ([CON-003]).

| Section | Content |
|---|---|
| User goal | The goal in one sentence, written from the user's view. |
| Roles | The roles that use the page and, for each role, the default arrangement of regions and collections (role presets, [PAT-002]). |
| Regions | Page header ([CMP-052]), main area, side panels and drawers, with the components allowed in each. |
| Required elements | Elements that must be present, such as title, the one primary action and Cancel ([QA-003] [DQ-26]). |
| Configurations | Optional elements and their limits, such as one to four contextual fields or up to ten secondary actions, and the settings placed behind a disclosure. |
| Layout and size | Supported layout types and the control size, from [FND-004] and the catalog above. |
| States | Empty, loading and error states for each data region ([QA-003] [DQ-04], [PAT-004]). |
| Save model | Explicit or implicit save, following [PAT-002]. Collections state whether they offer saved views. |
| Keyboard | Shortcuts specific to the page and the actions it adds to the command palette ([PAT-005]). |
| Compatible drawers | The drawer templates the page can open. |
| Responsive behavior | How regions stack or collapse at each breakpoint ([FND-004]). |

## Extension

Product teams extend a template only through its configurations and region slots. A change outside them is a new template proposal. This keeps product pages upgradeable when the template changes in a new release ([REL-001]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-010]: ../10-components/CMP-010-tabs.md
[CMP-021]: ../10-components/CMP-021-side-panel.md
[CMP-052]: ../10-components/CMP-052-page-header.md
[CMP-053]: ../10-components/CMP-053-anchor-navigation.md
[CMP-055]: ../10-components/CMP-055-bottom-drawer.md
[CMP-057]: ../10-components/CMP-057-gantt-schedule.md
[CMP-071]: ../10-components/CMP-071-event-calendar.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[DQ-04]: ../04-quality/QA-003-design-quality-rules.md#dq-04
[DQ-18]: ../04-quality/QA-003-design-quality-rules.md#dq-18
[DQ-19]: ../04-quality/QA-003-design-quality-rules.md#dq-19
[DQ-26]: ../04-quality/QA-003-design-quality-rules.md#dq-26
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[PAT-002]: PAT-002-save-and-collection-patterns.md
[PAT-004]: PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
