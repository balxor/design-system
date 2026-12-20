---
id: CMP-031
title: File uploader
version: 1.4.7
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CMP-001@2.42.0, CON-003@1.10.4, FND-002@1.8.0, FND-004@1.14.0, FND-005@1.6.2, QA-001@1.6.1]
related: [CMP-002, CMP-016, CON-002, DOC-004, FND-003, GOV-004, PAT-006, QA-002, REL-001]
---

# File uploader

## Purpose

A file uploader lets the user add one or more files to a form, such as a certificate, a configuration file or an attachment to a support request ([PAT-006]).

Lifecycle status: Preview ([CON-002]), since [GOV-004] [DEC-046]. The React component is exported with the `preview_` prefix ([REL-001]), tested in the Security overview pilot ([DEC-037]). The inventory in [CMP-001] tracks the status.

## Anatomy

1. Label and description with the accepted file types and the size limit
2. Drop zone, or an "Add file" button ([CMP-002])
3. File list: one row per file with name, size, status and a remove button
4. Error message per file

## Variants

| Variant | Use |
|---|---|
| Button | A button that opens the file browser. For forms where files are rare. |
| Drop zone | An area that accepts dropped files and opens the file browser on click. For tasks centered on files. |

## States

- Empty
- Drag over: the drop zone shows that it accepts the file
- Uploading: inline loading or a progress bar per file ([CMP-016])
- Uploaded
- Error per file: wrong type, too large or upload failed, with a retry action
- Disabled

## Sizes

One size for the drop zone and the file list. The button takes the sizes of [CMP-002].

## Tokens

Color tokens resolve in every theme ([FND-003]). The token check compares this table with the token source ([QA-002]).

| Part | Tokens |
|---|---|
| Drop zone border and drag over | `border-strong-01`, `border-interactive`, `layer-01`, `layer-hover-01` |
| Label and description | `text-primary`, `text-secondary` |
| File row | `layer-01`, `text-primary`, `text-secondary`, `icon-primary` |
| Uploaded mark | `support-success` |
| Error | `support-error`, `text-error` |
| Disabled | `text-disabled`, `border-disabled` |
| Focus | `focus` |
| Corner radius | `radius-none` ([FND-004]) |
| Type | `label-01`, `body-compact-01`, `helper-text-01` |

## Accessibility

- Built on the native `input type="file"`. The drop zone is a labeled button that opens it, so dropping is never the only way.
- Upload progress and errors are announced. Each remove button names its file: "Remove config.yaml".

Keyboard:

| Key | Action |
|---|---|
| Enter, Space | Opens the file browser from the button or the drop zone |
| Tab | Moves to the remove or retry button of each file |

## Content

- The description states types and limit: "YAML or JSON, up to 5 MB". Errors name the file and the problem: "config.zip is not a YAML or JSON file".

## Related rules

- Files are checked against type and size in the browser before upload, and again on the server.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: CMP-001-component-inventory.md
[CMP-002]: CMP-002-button.md
[CMP-016]: CMP-016-loading.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[DEC-037]: ../01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-046]: ../01-governance/GOV-004-decision-log.md#dec-046-six-supporting-components-move-to-preview
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
