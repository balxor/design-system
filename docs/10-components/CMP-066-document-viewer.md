---
id: CMP-066
title: Document viewer
version: 1.0.1
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, QA-001@1.7.0]
related: [CMP-031, CMP-033, CMP-046, CMP-054, CON-002, CON-004, DOC-004, FND-003, FND-004, FND-005, FND-007, GOV-004, QA-002, REL-001]
---

# Document viewer

## Purpose

A document viewer shows files in the page, such as the attachments of an incident or a signed contract, so that the user does not have to download them first. A short piece of code or a command is a code snippet ([CMP-033]), log entries are in the log viewer ([CMP-046]), and files are added with the file uploader ([CMP-031]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-073]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Detection rules pilot ([DEC-072]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. List of files, when there are several
2. Name and details of the file
3. Zoom buttons, for an image
4. Download
5. Previous and next file, when there are several
6. File

## Variants

| Variant | Use |
|---|---|
| Image | Fits the width at first. Zoom from 25% to 400%. |
| Text | Plain text with a fixed-width font. |
| PDF | Shown by the PDF viewer of the browser. |
| Other | No preview. The user can download the file. |

## States

- Loading
- Ready
- File could not be shown
- No preview

## Sizes

The viewer takes the width of its container, and the file has a height of 400px. The list of files stands at the left from the `md` breakpoint and above the file below it.

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Background, list, area behind an image | `background`, `layer-01` |
| Edges | `border-subtle-01` |
| Selected file | `layer-selected-01`, `border-interactive` |
| Hover | `layer-hover-01` |
| Names | `text-primary` |
| Sizes, details and messages | `text-secondary` |
| Buttons | `icon-primary`, `icon-disabled` |
| Error icon | `support-error` |
| Focus | `focus` |
| Type | `heading-compact-01`, `body-compact-01`, `label-01`, `code-02` |

## Accessibility

- The viewer is a named region, and the file is a region named by the file. It can have focus, so the keyboard scrolls it ([QA-001]).
- An image needs a text alternative that says what it shows. Without one, the file name is used.
- Every button is named, with the file name for the download.
- The PDF viewer of the browser has its own keyboard commands. The download is the alternative for a PDF that is not accessible.

Keyboard:

| Key | Action |
|---|---|
| Tab | Moves through the files, the buttons and the file |
| Arrow keys, Page Up, Page Down | Scrolls the file |
| Plus, Minus | Zooms an image |
| 0 | Fits an image to the width again |

## Content

- The details say who added the file and when.
- The message for a failure says what the user can do: download the file, or try again later.

## Related rules

- The product serves the files from its own address, after it has checked the type and scanned the content. The viewer does not check files.
- Text is shown as text, also when it contains HTML. HTML files are of the type text or other, so a file cannot run code in the page. Images, also SVG images, are loaded as images and cannot run code.
- A product with a content security policy allows frames and images from the address of the files.
- Files that come from outside, such as a suspicious attachment, are of the type other and are opened in a separate analysis environment.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-031]: CMP-031-file-uploader.md
[CMP-033]: CMP-033-code-snippet.md
[CMP-046]: CMP-046-log-viewer.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-072]: ../01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: ../01-governance/GOV-004-decision-log.md#dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
