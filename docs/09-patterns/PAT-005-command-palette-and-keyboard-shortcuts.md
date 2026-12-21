---
id: PAT-005
title: Command palette and keyboard shortcuts
version: 1.2.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [QA-001@1.7.0, DOC-004@1.4.1]
related: [PAT-002, PAT-003, QA-003, QA-004]
---

# Command palette and keyboard shortcuts

## Scope

This document defines how DTrust products let frequent users move and act without the pointer: a command palette for search, navigation and actions, and a set of keyboard shortcuts. Every function reached through the palette or a shortcut is also available through visible controls. The palette and shortcuts make work faster; they are never the only path.

## Command palette

The command palette is a dialog with one search field and a list of results.

### Opening and closing

1. `Ctrl+K` on Windows and Linux, and `Cmd+K` on macOS, opens the palette from anywhere in the product. A search button in the header opens it as well and shows the shortcut in its tooltip.
2. `Esc` closes the palette. Focus returns to the element that had focus before it opened ([QA-001]).
3. The palette opens with focus in the search field. When the field is empty, the list shows recent items and suggested actions for the current page.

### Results

| Group | Content |
|---|---|
| Actions | Commands the user can run on the current page or in the product, such as "Create contract" or "Export list". |
| Pages | Destinations in the product's navigation, and the saved views the user can open ([PAT-002]). |
| Records | Objects the user is permitted to open, such as a contract or a customer. |
| Recent | Items the user opened or ran recently. |

- Results are grouped in the order above, with a heading per group. Each result shows its name, its location or type, and its shortcut when one exists.
- The list shows only actions and records the user's role permits. An action that is not available on the current page is not listed.
- Matching tolerates word order and small typing errors. The matched text is marked in bold.
- When nothing matches, the list says so and offers a search of all records with the typed text.

### Keyboard and assistive technology

- Arrow keys move through results, `Enter` runs the selected result, `Tab` moves between the field and group filters.
- The field and list follow the combobox pattern of the WAI-ARIA Authoring Practices ([QA-001]).
- The number of results is announced through a status region after typing stops, for example "8 results".
- Running an action closes the palette and moves focus to the result of the action. An action that changes or deletes data asks for confirmation as it would from a button.

### AI requests

When the product has an AI feature, a typed request that does not match a result can be passed to it ("Ask: ..."). The answer follows [PAT-003], including the AI label and the AI notice.

## Keyboard shortcuts

### Rules

1. Shortcuts use a modifier key (`Ctrl`, `Cmd`, `Alt` or `Shift`) or work only while a specific component has focus. A shortcut that is a single letter, number or symbol can be turned off or remapped in the user's settings, as WCAG 2.2 requires.
2. Shortcuts do not override browser, operating system or screen reader shortcuts.
3. `Shift+?` opens a list of all shortcuts for the current page, grouped by area. The list is also linked from the help menu.
4. Menu items, tooltips and palette results show the shortcut of the action they describe.
5. Each product registers its shortcuts in one place, so the list, the palette and the tooltips show the same keys.

### Standard shortcuts

Products use these keys for these actions. A product does not assign them to anything else.

| Keys | Action |
|---|---|
| `Ctrl+K` / `Cmd+K` | Open the command palette |
| `Shift+?` | Show keyboard shortcuts |
| `Ctrl+S` / `Cmd+S` | Save, on pages with explicit save ([PAT-002]) |
| `Ctrl+Z` / `Cmd+Z` | Undo, where undo exists ([PAT-002]) |
| `Ctrl+Shift+Z` / `Cmd+Shift+Z` | Redo |
| `Ctrl+F` / `Cmd+F` | Left to the browser unless the page has its own search of content that the browser cannot reach |
| `Esc` | Close the topmost dialog, drawer, menu or palette |

## Verification

The delivery gate evidence ([QA-004]) includes opening the palette with the keyboard, running one action from it, closing it with focus returned, and the shortcut list on each changed page.

<!-- link targets: written by scripts/doctrace.py links -->

[PAT-002]: PAT-002-save-and-collection-patterns.md
[PAT-003]: PAT-003-ai-interaction-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
