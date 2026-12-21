---
id: CMP-001
title: Component inventory
version: 2.42.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CON-002@1.5.1, CON-003@1.10.4, FND-001@1.5.3, FND-004@1.14.0, QA-001@1.8.0]
related: [CMP-002, CMP-003, CMP-004, CMP-005, CMP-006, CMP-007, CMP-008, CMP-009, CMP-010, CMP-011, CMP-012, CMP-013, CMP-014, CMP-015, CMP-016, CMP-017, CMP-018, CMP-019, CMP-020, CMP-021, CMP-022, CMP-023, CMP-024, CMP-025, CMP-026, CMP-027, CMP-028, CMP-029, CMP-030, CMP-031, CMP-032, CMP-033, CMP-034, CMP-035, CMP-036, CMP-037, CMP-038, CMP-039, CMP-040, CMP-041, CMP-042, CMP-043, CMP-044, CMP-045, CMP-046, CMP-047, CMP-048, CMP-049, CMP-050, CMP-051, CMP-052, CMP-053, CMP-054, CMP-055, CMP-056, CMP-057, CMP-058, CMP-059, CMP-060, CMP-061, CMP-062, CMP-063, CMP-064, CMP-065, CMP-066, CMP-067, CMP-068, CMP-069, CMP-070, CMP-071, CON-004, DOC-004, ENG-001, ENG-002, FND-008, GOV-004, PAT-001, PAT-005, PAT-006, PAT-007, PAT-008, PAT-009, PAT-010, PAT-011, QA-002, REL-001]
---

# Component inventory

## Scope

This document lists the core components of DTrust, their lifecycle status and the specification of each. It is the component status table that [CON-002] requires. Each component has its own specification document, [CMP-002] onward. Patterns and page templates that combine these components are in [PAT-001] to [PAT-011].

## Inventory

| ID | Component | Category | Sizes | Component tokens | Status | Specification | Code |
|---|---|---|---|---|---|---|---|
| [CMP-002](CMP-002-button.md) | Button | Actions | sm, md, lg | `button` | Preview | Done | React |
| [CMP-003](CMP-003-link.md) | Link | Actions | One size | None | Preview | Done | React |
| [CMP-004](CMP-004-text-input.md) | Text input | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-005](CMP-005-select.md) | Select and dropdown | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-006](CMP-006-checkbox.md) | Checkbox | Inputs | One size | None | Preview | Done | React |
| [CMP-007](CMP-007-radio-button.md) | Radio button | Inputs | One size | None | Preview | Done | React |
| [CMP-008](CMP-008-toggle.md) | Toggle | Inputs | sm, md | None | Preview | Done | React |
| [CMP-009](CMP-009-search.md) | Search | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-010](CMP-010-tabs.md) | Tabs | Navigation | One size | None | Preview | Done | React |
| [CMP-011](CMP-011-content-switcher.md) | Content switcher | Navigation | sm, md, lg | `content-switcher` | Preview | Done | React |
| [CMP-012](CMP-012-breadcrumb.md) | Breadcrumb | Navigation | One size | None | Preview | Done | React |
| [CMP-013](CMP-013-pagination.md) | Pagination | Navigation | sm, md, lg | None | Preview | Done | React |
| [CMP-014](CMP-014-ui-shell.md) | UI shell | Navigation | One size | None | Preview | Done | React |
| [CMP-015](CMP-015-notification.md) | Notification | Feedback | One size | `notification` | Preview | Done | React |
| [CMP-016](CMP-016-loading.md) | Loading indicators | Feedback | One size | None | Preview | Done | React |
| [CMP-017](CMP-017-data-table.md) | Data table | Data display | sm, md, lg | None | Preview | Done | React |
| [CMP-018](CMP-018-tag.md) | Tag | Data display | md, lg | `tag` | Preview | Done | React |
| [CMP-019](CMP-019-tile.md) | Tile | Data display | One size | None | Preview | Done | React |
| [CMP-020](CMP-020-modal.md) | Modal | Overlays | xs, sm, md, lg | None | Preview | Done | React |
| [CMP-021](CMP-021-side-panel.md) | Side panel | Overlays | sm, md, lg | None | Preview | Done | React |
| [CMP-022](CMP-022-popover.md) | Popover, tooltip and toggletip | Overlays | One size | None | Preview | Done | React |
| [CMP-023](CMP-023-menu.md) | Menu | Overlays | sm, md, lg | None | Preview | Done | React |
| [CMP-024](CMP-024-accordion.md) | Accordion | Disclosure | sm, md, lg | None | Preview | Done | React |
| [CMP-025](CMP-025-command-palette.md) | Command palette | Navigation | One size | None | Preview | Done | React |
| [CMP-026](CMP-026-ai-label.md) | AI label | AI | sm, md | None | Preview | Done | React |
| [CMP-027](CMP-027-status-indicator.md) | Status indicator | Data display | One size | None | Preview | Done | React |
| [CMP-028](CMP-028-date-picker.md) | Date picker | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-029](CMP-029-number-input.md) | Number input | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-030](CMP-030-form.md) | Form | Inputs | One size | None | Preview | Done | React |
| [CMP-031](CMP-031-file-uploader.md) | File uploader | Inputs | One size | None | Preview | Done | React |
| [CMP-032](CMP-032-progress-indicator.md) | Progress indicator | Navigation | One size | None | Preview | Done | React |
| [CMP-033](CMP-033-code-snippet.md) | Code snippet | Data display | One size | None | Preview | Done | React |
| [CMP-034](CMP-034-structured-list.md) | Structured list | Data display | One size | None | Preview | Done | React |
| [CMP-035](CMP-035-tree-view.md) | Tree view | Navigation | sm | None | Preview | Done | React |
| [CMP-036](CMP-036-chart.md) | Chart | Data display | One size | None | Preview | Done | React |
| [CMP-037](CMP-037-notification-panel.md) | Notification panel | Feedback | One size | None | Preview | Done | React |
| [CMP-038](CMP-038-time-range-picker.md) | Time range picker | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-039](CMP-039-sparkline.md) | Sparkline | Data display | One size | None | Preview | Done | React |
| [CMP-040](CMP-040-meter.md) | Meter | Data display | One size | None | Preview | Done | React |
| [CMP-041](CMP-041-donut-chart.md) | Donut chart | Data display | One size | None | Preview | Done | React |
| [CMP-042](CMP-042-heatmap.md) | Heatmap | Data display | One size | None | Preview | Done | React |
| [CMP-043](CMP-043-dashboard-grid.md) | Dashboard grid | Layout | One size | None | Preview | Done | React |
| [CMP-044](CMP-044-widget.md) | Widget | Layout | One size | None | Preview | Done | React |
| [CMP-045](CMP-045-query-editor.md) | Query editor | Inputs | md | None | Preview | Done | React |
| [CMP-046](CMP-046-log-viewer.md) | Log viewer | Data display | One size | None | Preview | Done | React |
| [CMP-047](CMP-047-trace-waterfall.md) | Trace waterfall | Data display | One size | None | Preview | Done | React |
| [CMP-048](CMP-048-service-map.md) | Service map | Data display | One size | None | Preview | Done | React |
| [CMP-049](CMP-049-network-topology.md) | Network topology | Data display | One size | None | Preview | Done | React |
| [CMP-050](CMP-050-uptime-bar.md) | Uptime bar | Data display | One size | None | Preview | Done | React |
| [CMP-051](CMP-051-slider.md) | Slider | Inputs | One size | None | Preview | Done | React |
| [CMP-052](CMP-052-page-header.md) | Page header | Navigation | One size | None | Preview | Done | React |
| [CMP-053](CMP-053-anchor-navigation.md) | Anchor navigation | Navigation | One size | None | Preview | Done | React |
| [CMP-054](CMP-054-empty-state.md) | Empty state and error page | Feedback | sm, md | None | Preview | Done | React |
| [CMP-055](CMP-055-bottom-drawer.md) | Bottom drawer | Overlays | sm, md, lg | None | Preview | Done | React |
| [CMP-056](CMP-056-event-timeline.md) | Event timeline | Data display | One size | None | Preview | Done | React |
| [CMP-057](CMP-057-gantt-schedule.md) | Gantt schedule | Data display | One size | None | Preview | Done | React |
| [CMP-058](CMP-058-condition-builder.md) | Condition builder | Inputs | sm | None | Preview | Done | React |
| [CMP-059](CMP-059-time-picker.md) | Time picker | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-060](CMP-060-avatar-and-person.md) | Avatar and person | Data display | sm, md, lg | None | Preview | Done | React |
| [CMP-061](CMP-061-toolbar.md) | Toolbar | Actions | sm, md, lg | None | Preview | Done | React |
| [CMP-062](CMP-062-geographic-map.md) | Geographic map | Data display | One size | None | Preview | Done | React |
| [CMP-063](CMP-063-sankey-chart.md) | Sankey chart | Data display | One size | None | Preview | Done | React |
| [CMP-064](CMP-064-setup-checklist.md) | Setup checklist | Feedback | One size | None | Preview | Done | React |
| [CMP-065](CMP-065-guided-tip.md) | Guided tip | Feedback | One size | None | Preview | Done | React |
| [CMP-066](CMP-066-document-viewer.md) | Document viewer | Data display | One size | None | Preview | Done | React |
| [CMP-067](CMP-067-count-badge.md) | Count badge | Data display | One size | None | Preview | Done | React |
| [CMP-068](CMP-068-split-button.md) | Split button | Actions | sm, md, lg | None | Preview | Done | React |
| [CMP-069](CMP-069-edit-in-place.md) | Edit in place | Inputs | sm, md, lg | None | Preview | Done | React |
| [CMP-070](CMP-070-treemap.md) | Treemap | Data display | One size | None | Preview | Done | React |
| [CMP-071](CMP-071-event-calendar.md) | Event calendar | Data display | One size | None | Preview | Done | React |

Every component starts at Draft ([CON-002]). It becomes a Preview candidate when its contributors decide that it meets the definition in [CON-002]: partially complete, with measurable results, named stakeholder teams and a stated business value. It moves to Preview only through the exit gate in [CON-002], which the core team decides, and to Stable only when it meets every item in [CON-003].

All 70 components are in Preview. Labs holds no component, and `@balxor/react/labs` exports nothing. The components and the variants added later reached Preview in ten steps, each recorded in [GOV-004]:

| Decision | Date | Components | Tested in |
|---|---|---|---|
| [DEC-018] | 2026-12-15 | [CMP-002], [CMP-003], [CMP-004], [CMP-005], [CMP-009], [CMP-011], [CMP-014], [CMP-015], [CMP-016], [CMP-017], [CMP-018], [CMP-019], [CMP-025], [CMP-026], [CMP-027] | Contracts overview pilot ([DEC-016]) |
| [DEC-042] | 2026-12-16 | [CMP-006], [CMP-007], [CMP-008], [CMP-028], [CMP-029], [CMP-030], [CMP-036], [CMP-037] and the banner variant of [CMP-015] | Security overview pilot ([DEC-037]) |
| [DEC-044] | 2026-12-16 | [CMP-010], [CMP-012], [CMP-013], [CMP-020], [CMP-021], [CMP-022], [CMP-023] | Security overview pilot ([DEC-037]) |
| [DEC-046] | 2026-12-16 | [CMP-024], [CMP-031], [CMP-032], [CMP-033], [CMP-034], [CMP-035] | Security overview pilot ([DEC-037]) |
| [DEC-059] | 2026-12-16 | [CMP-038] to [CMP-051]; the combo box and multiselect ([CMP-005]), text area ([CMP-004]), header user menu ([CMP-014]), toast ([CMP-015]) and advanced data table ([CMP-017]) variants | Security overview pilot ([DEC-037]) and Service health pilot ([DEC-053]) |
| [DEC-064] | 2026-12-20 | The dropdown ([CMP-005]), loading for a region or a page ([CMP-016]), selectable and operational tag ([CMP-018]), clickable, selectable and expandable tile ([CMP-019]) and context menu ([CMP-023]) variants | Storybook; not used in a pilot yet |
| [DEC-068] | 2026-12-20 | Additions to tabs ([CMP-010]), data table ([CMP-017]), menu ([CMP-023]), date picker ([CMP-028]), tree view ([CMP-035]), chart ([CMP-036]) and slider ([CMP-051]) | Storybook; not used in a pilot yet |
| [DEC-066] | 2026-12-20 | [CMP-052] to [CMP-057] | Maintenance schedule pilot ([DEC-065]) |
| [DEC-073] | 2026-12-20 | [CMP-058] to [CMP-067] | Detection rules pilot ([DEC-072]) |
| [DEC-076] | 2026-12-20 | [CMP-068] to [CMP-071] | Maintenance schedule pilot ([DEC-075]) |

For every decision:

- Stakeholder teams: DTrust Research and Development, and DevOps.
- Evidence of need: DTrust Research and Development will use the components in the Operational Platform, and DevOps in the Operational Dashboard.
- Business value: shared components cut the time it takes to build a new screen, and keep every DTrust product consistent and meeting the accessibility standard without each product redoing that work.

In Preview, the React components are exported with the `preview_` prefix, for example `import { preview_DataTable as DataTable } from '@balxor/react'` ([REL-001]). Their API can change in a minor version.

Each component has a default story and a playground story in the React Storybook ([ENG-001]), and visual regression baselines for every story ([QA-002]). The design lead reviewed each component in Storybook and tested it with a keyboard and the NVDA screen reader before its decision ([DEC-024] to [DEC-027] and [DEC-030] for the first 15; [DEC-042], [DEC-044], [DEC-046], [DEC-059], [DEC-064], [DEC-066], [DEC-069], [DEC-073] and [DEC-076] for the others). Stable also needs the full screen reader sign-off in [QA-001] and three months in Preview, counted from the date of each decision ([CON-002]).

## What each specification contains

Each specification follows the same sections, which cover the design specification items in [CON-003]:

| Section | Content |
|---|---|
| Purpose | What the component is for, and which component to use instead in nearby cases |
| Anatomy | The numbered parts of the component |
| Variants | Each variant and when to use it |
| States | Every interaction state that applies |
| Sizes | Heights from the control size tokens ([FND-004]), or the component's own sizes where it is not a control |
| Tokens | The tokens each part uses, by name |
| Accessibility | Semantics, accessible names, focus behavior and the keyboard table ([QA-001]) |
| Content | Label and message rules ([DOC-004]) |
| Related rules | Patterns and quality rules that apply to the component |

## Tokens in specifications

A specification names tokens only; it never gives a raw color, size or duration. A component uses system tokens wherever they fit. A component gets its own component tokens ([FND-001]) only when its colors differ from the system tokens, as for button, notification, tag and content switcher. Component tokens live in `tokens/components/<component>.json`, one group per theme, and the file pins its specification.

The token check (`npm run tokens:check`, [QA-002]) keeps the specifications and the token source in sync. It fails when:

- a specification names a token that does not exist,
- a component token is not named in its specification,
- a component token file pins an outdated specification version,
- a specification gives a control size height that differs from the `control-size-*` token,
- a specification is missing from this inventory, or the inventory lists a specification that does not exist.

## Adding a component

A new component follows the asset lifecycle in [CON-002] and starts in Labs ([CON-004]). Its specification is added as the next CMP document, with the status Draft or Preview candidate, and a row is added to the inventory in the same change.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-002]: CMP-002-button.md
[CMP-003]: CMP-003-link.md
[CMP-004]: CMP-004-text-input.md
[CMP-005]: CMP-005-select.md
[CMP-006]: CMP-006-checkbox.md
[CMP-007]: CMP-007-radio-button.md
[CMP-008]: CMP-008-toggle.md
[CMP-009]: CMP-009-search.md
[CMP-010]: CMP-010-tabs.md
[CMP-011]: CMP-011-content-switcher.md
[CMP-012]: CMP-012-breadcrumb.md
[CMP-013]: CMP-013-pagination.md
[CMP-014]: CMP-014-ui-shell.md
[CMP-015]: CMP-015-notification.md
[CMP-016]: CMP-016-loading.md
[CMP-017]: CMP-017-data-table.md
[CMP-018]: CMP-018-tag.md
[CMP-019]: CMP-019-tile.md
[CMP-020]: CMP-020-modal.md
[CMP-021]: CMP-021-side-panel.md
[CMP-022]: CMP-022-popover.md
[CMP-023]: CMP-023-menu.md
[CMP-024]: CMP-024-accordion.md
[CMP-025]: CMP-025-command-palette.md
[CMP-026]: CMP-026-ai-label.md
[CMP-027]: CMP-027-status-indicator.md
[CMP-028]: CMP-028-date-picker.md
[CMP-029]: CMP-029-number-input.md
[CMP-030]: CMP-030-form.md
[CMP-031]: CMP-031-file-uploader.md
[CMP-032]: CMP-032-progress-indicator.md
[CMP-033]: CMP-033-code-snippet.md
[CMP-034]: CMP-034-structured-list.md
[CMP-035]: CMP-035-tree-view.md
[CMP-036]: CMP-036-chart.md
[CMP-037]: CMP-037-notification-panel.md
[CMP-038]: CMP-038-time-range-picker.md
[CMP-051]: CMP-051-slider.md
[CMP-052]: CMP-052-page-header.md
[CMP-057]: CMP-057-gantt-schedule.md
[CMP-058]: CMP-058-condition-builder.md
[CMP-067]: CMP-067-count-badge.md
[CMP-068]: CMP-068-split-button.md
[CMP-071]: CMP-071-event-calendar.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[CON-004]: ../02-contribution/CON-004-labs.md
[DEC-016]: ../01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-018]: ../01-governance/GOV-004-decision-log.md#dec-018-pilot-components-move-to-preview
[DEC-024]: ../01-governance/GOV-004-decision-log.md#dec-024-tags-use-the-small-radius
[DEC-027]: ../01-governance/GOV-004-decision-log.md#dec-027-notification-action-hover-follows-the-status-color
[DEC-030]: ../01-governance/GOV-004-decision-log.md#dec-030-manual-screen-reader-test-of-the-15-preview-components-signed-off
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-042]: ../01-governance/GOV-004-decision-log.md#dec-042-nine-labs-components-move-to-preview
[DEC-044]: ../01-governance/GOV-004-decision-log.md#dec-044-seven-overlay-and-navigation-components-move-to-preview
[DEC-046]: ../01-governance/GOV-004-decision-log.md#dec-046-six-supporting-components-move-to-preview
[DEC-053]: ../01-governance/GOV-004-decision-log.md#dec-053-trace-waterfall-and-service-map
[DEC-059]: ../01-governance/GOV-004-decision-log.md#dec-059-the-monitoring-components-move-to-preview
[DEC-064]: ../01-governance/GOV-004-decision-log.md#dec-064-the-specified-variants-move-to-preview-and-version-030
[DEC-065]: ../01-governance/GOV-004-decision-log.md#dec-065-six-components-for-page-structure-schedules-and-history
[DEC-066]: ../01-governance/GOV-004-decision-log.md#dec-066-the-page-structure-schedule-and-history-components-move-to-preview
[DEC-068]: ../01-governance/GOV-004-decision-log.md#dec-068-ten-features-added-to-components-in-preview
[DEC-069]: ../01-governance/GOV-004-decision-log.md#dec-069-version-050
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[DEC-075]: ../01-governance/GOV-004-decision-log.md#dec-075-split-button-edit-in-place-treemap-and-event-calendar
[DEC-076]: ../01-governance/GOV-004-decision-log.md#dec-076-split-button-edit-in-place-treemap-and-event-calendar-move-to-preview
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-011]: ../09-patterns/PAT-011-overflow-content.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
