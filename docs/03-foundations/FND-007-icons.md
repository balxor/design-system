---
id: FND-007
title: Icons
version: 2.17.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-21
depends_on: [FND-001@1.5.2, FND-002@2.2.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.7.0, ENG-002@1.22.0]
related: [CMP-002, CMP-004, CMP-006, CMP-009, CMP-011, CMP-012, CMP-014, CMP-015, CMP-017, CMP-019, CMP-022, CMP-023, CMP-025, CMP-027, CMP-028, CMP-031, CMP-032, CMP-033, CMP-035, CMP-037, CMP-038, CMP-043, CMP-044, CMP-048, CMP-049, CMP-054, CMP-055, CMP-058, CMP-059, CMP-060, CMP-066, CMP-069, CMP-071, CON-001, GOV-004, PAT-004, QA-003]
---

# Icons

## Icon set

DTrust icons are line icons with rounded ends, drawn on a 24px grid. `@balxor/icons` exports them as React components, built on the open source `lucide-react` package ([ENG-002], [GOV-004] [DEC-032]). Components and products import icons only from `@balxor/icons`. An icon that is not exported yet is added to the package by a pull request that names the component or screen that needs it ([CON-001]). Products do not draw their own icons and do not import icons from other sets.

The package exports these icons:

| Icon | Meaning in DTrust components |
|---|---|
| `Plus` | Create or add an item |
| `ArrowDown`, `ArrowUp`, `ArrowUpDown` | Sort direction of a table column: descending, ascending, not sorted ([CMP-017]) |
| `CircleCheck` | Success status ([FND-002]) |
| `ChevronDown` | Opens a list, such as a select or a menu button |
| `X` | Closes or removes, such as a notification, a tag or a dialog |
| `ChevronUp` | Expands a collapsed bottom drawer ([CMP-055]) |
| `Inbox` | An area that will hold items, in an empty state ([CMP-054]) |
| `SearchX` | No results, or a page that was not found ([CMP-054]) |
| `Lock` | A page the user may not see ([CMP-054]) |
| `Wrench` | Planned maintenance ([CMP-054]) |
| `Download` | Downloads a file |
| `CircleX` | Error status ([FND-002]) |
| `Circle` | A step that is not started in a progress indicator ([CMP-032]) |
| `CircleDot` | The current step in a progress indicator ([CMP-032]) |
| `Copy` | Copies a code snippet to the clipboard ([CMP-033]) |
| `Upload` | Opens the file browser from a file uploader ([CMP-031]) |
| `Clock` | Opens the time range picker ([CMP-038]) and the list of a time picker ([CMP-059]) |
| `RefreshCw` | Refreshes the data of a page now ([CMP-038]) or of a widget ([CMP-044]) |
| `GripVertical` | Move handle of a widget on a dashboard ([CMP-043]) |
| `Server`, `Database`, `Layers`, `Globe` | Service, database, queue and external service in a service map ([CMP-048]) |
| `Columns3Cog` | Opens the column settings of a data table ([CMP-017]) |
| `Star` | Pins a row of a data table; filled in gold when the row is pinned ([CMP-017]) |
| `Cloud`, `BrickWall`, `Router`, `Network`, `Monitor`, `Wifi` | Internet, firewall, router, switch, workstation and access point in a network topology ([CMP-049]) |
| `Maximize2` | Expands a widget into a large dialog ([CMP-044]) |
| `Info` | Information status ([FND-002]) |
| `TriangleAlert` | Warning status ([FND-002]) |
| `Menu` | Opens the side navigation of the UI shell ([CMP-014]) |
| `PanelLeftClose`, `PanelLeftOpen` | Collapses the side navigation to a rail, and opens it again ([CMP-014]) |
| `LayoutDashboard`, `ShieldAlert`, `Siren`, `HardDrive`, `ListChecks` | Areas in the side navigation: overview, investigation of alerts, on call, inventory of hosts and devices, rules ([CMP-014]) |
| `Eye`, `EyeOff` | Shows and hides a password or another secret value ([CMP-004]) |
| `ArrowRight` | The whole tile is a link ([CMP-019]) |
| `List`, `LayoutGrid` | Shows a collection as a list or as a grid ([CMP-011]) |
| `Search` | Search field and the command palette trigger ([CMP-009], [CMP-025]) |
| `Check`, `Minus` | Selected and partly selected mark of a checkbox ([CMP-006]) and of a tree node ([CMP-035]). `Check` also marks the options that are on in a menu ([CMP-023]). |
| `Pencil` | Edit the value of a table cell ([CMP-017]) or a value in place ([CMP-069]) |
| `Pin` | Keep a table column in view ([CMP-017]) |
| `Trash2` | Removes a condition or a group ([CMP-058]), or deletes an item |
| `User` | No person is assigned ([CMP-060]) |
| `File`, `FileImage`, `FileText` | Type of a file: other, image, and text or PDF ([CMP-066]) |
| `ZoomIn`, `ZoomOut` | Makes an image larger or smaller ([CMP-066]) |
| `OctagonAlert`, `TriangleAlert`, `Diamond`, `CircleArrowDown` | Critical, High, Medium and Low severity ([CMP-027]) |
| `Calendar`, `ChevronLeft`, `ChevronRight` | Opens the calendar of a date picker and moves between months ([CMP-028]). The arrows also move the event calendar ([CMP-071]). |
| `Bell` | Opens the notification panel from the UI shell header ([CMP-037]) |
| `EllipsisVertical` | Opens an overflow menu ([CMP-023]), such as the actions of a table row or the collapsed levels of a breadcrumb ([CMP-012]) |

One icon has one meaning across all DTrust products. An icon that already has a meaning in this table is not used for another action.

## Line weight

Every icon has a 1.5px line at every size. The line does not scale with the icon, so a 16px icon is as sharp as a 24px icon. `@balxor/icons` sets this by default, and products do not change it.

## Sizes

| Size | Use |
|---|---|
| 16px | The default. Icons in components and next to 14px text, such as `body-compact-01` ([FND-005]). |
| 20px | Icons next to 16px text, icons in `lg` controls and the actions in the UI shell header. |
| 24px and 32px | Only where a larger icon is needed on its own, such as the icon in an empty state ([PAT-004]). |

A screen uses the same icon size for the same purpose throughout. The size of an icon next to text follows the text size in the table above.

## Color

Icons have one color, set on the line. They use the icon tokens in [FND-002]: `icon-primary`, `icon-secondary`, `icon-interactive`, `icon-on-color`, `icon-inverse` and `icon-disabled`. Status icons use the support token for their status, together with a text label ([QA-001]).

The warning icon is the one exception. A yellow line does not reach 3:1 on light backgrounds, so the warning triangle is filled with `support-warning` and drawn with `icon-on-warning`, in every theme.

An icon next to text has the same color as the text. A standalone icon that carries meaning has a contrast of at least 3:1 with its background, and the pairing is listed in `tokens/color/pairings.json` ([FND-002]).

An icon has no interaction states of its own. On hover, focus and press, the background of the control around it changes.

## Alignment

An icon next to text is centered vertically on the text, not aligned to the baseline. The space between icon and text is a spacing token ([FND-004]), set in the specification of each component.

## Accessibility

- An icon-only button has an accessible name and shows the name in a tooltip on hover and focus ([CMP-002], [CMP-022]).
- An icon next to a visible label is decorative and hidden from assistive technology.
- An icon is never the only way to tell a status or a meaning. A text label or an accessible name always comes with it ([QA-001]).
- The target of an interactive icon is the control around it, not the icon. The control is at least 24 by 24 CSS pixels, and 44 by 44 on layouts for touch input ([QA-001]). Icon-only buttons use the control sizes in [FND-004].

## Pictograms

DTrust does not use pictograms ([GOV-004], [DEC-031]). The products are internal work tools, and empty states and onboarding steps use text, a 32px icon or an illustration that follows [QA-003] [DQ-17]. A product that needs pictograms asks the core team, and the decision is recorded in [GOV-004].

## Code

```tsx
import { Download } from '@balxor/icons';

<Download aria-hidden="true" />
<Download size={20} aria-hidden="true" />
```

Components pass `size` when it is not 16, and `aria-hidden` for decorative icons. An icon-only button passes its name to the button, not to the icon ([CMP-002]).

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-002]: ../10-components/CMP-002-button.md
[CMP-004]: ../10-components/CMP-004-text-input.md
[CMP-006]: ../10-components/CMP-006-checkbox.md
[CMP-009]: ../10-components/CMP-009-search.md
[CMP-011]: ../10-components/CMP-011-content-switcher.md
[CMP-012]: ../10-components/CMP-012-breadcrumb.md
[CMP-014]: ../10-components/CMP-014-ui-shell.md
[CMP-017]: ../10-components/CMP-017-data-table.md
[CMP-019]: ../10-components/CMP-019-tile.md
[CMP-022]: ../10-components/CMP-022-popover.md
[CMP-023]: ../10-components/CMP-023-menu.md
[CMP-025]: ../10-components/CMP-025-command-palette.md
[CMP-027]: ../10-components/CMP-027-status-indicator.md
[CMP-028]: ../10-components/CMP-028-date-picker.md
[CMP-031]: ../10-components/CMP-031-file-uploader.md
[CMP-032]: ../10-components/CMP-032-progress-indicator.md
[CMP-033]: ../10-components/CMP-033-code-snippet.md
[CMP-035]: ../10-components/CMP-035-tree-view.md
[CMP-037]: ../10-components/CMP-037-notification-panel.md
[CMP-038]: ../10-components/CMP-038-time-range-picker.md
[CMP-043]: ../10-components/CMP-043-dashboard-grid.md
[CMP-044]: ../10-components/CMP-044-widget.md
[CMP-048]: ../10-components/CMP-048-service-map.md
[CMP-049]: ../10-components/CMP-049-network-topology.md
[CMP-054]: ../10-components/CMP-054-empty-state.md
[CMP-055]: ../10-components/CMP-055-bottom-drawer.md
[CMP-058]: ../10-components/CMP-058-condition-builder.md
[CMP-059]: ../10-components/CMP-059-time-picker.md
[CMP-060]: ../10-components/CMP-060-avatar-and-person.md
[CMP-066]: ../10-components/CMP-066-document-viewer.md
[CMP-069]: ../10-components/CMP-069-edit-in-place.md
[CMP-071]: ../10-components/CMP-071-event-calendar.md
[CON-001]: ../02-contribution/CON-001-contribution-model.md
[DEC-031]: ../01-governance/GOV-004-decision-log.md#dec-031-icons-foundation-and-no-pictograms
[DEC-032]: ../01-governance/GOV-004-decision-log.md#dec-032-lucide-icons
[DQ-17]: ../04-quality/QA-003-design-quality-rules.md#dq-17
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[FND-002]: FND-002-color-tokens.md
[FND-004]: FND-004-spacing-and-layout.md
[FND-005]: FND-005-typography.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
