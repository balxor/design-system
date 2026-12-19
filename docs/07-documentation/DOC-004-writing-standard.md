---
id: DOC-004
title: Writing standard
version: 1.4.1
status: approved
owner: Product Manager (core)
last_reviewed: 2026-12-20
depends_on: [DOC-001@2.0.0, DS-002@1.2.1]
related: [PAT-002, PAT-003, PAT-004, PAT-005, QA-003, QA-004]
---

# Writing standard

## Scope

This standard applies to interface text in DTrust components and products, to the documentation site, to the documents in this repository, to release notes and to code comments. It applies in the same way to text written by a person and to text produced with a writing assistant.

## Principles

1. Never invent facts. A text adds no number, name, date, quote, source or claim that is not in the source material. Missing information is marked `[data needed: description]`.
2. Say what the thing does. Replace general praise with the specific function, limit or result.
3. Keep the author's voice. Removing every trace of style produces text that is as unnatural as text full of stock phrases. When a product has a voice guide, the guide wins over the style rules below, except the punctuation rule.

## Rules for all text

| Area | Rule | Instead of | Write |
|---|---|---|---|
| Punctuation | No em dash or en dash. Use a period, comma, colon or parentheses. Ranges use "to". | 5–10 users | 5 to 10 users |
| Vocabulary | No empty vocabulary: seamless, robust, cutting-edge, next-generation, revolutionary, effortless, unlock, elevate, empower, leverage, journey, landscape. | Unlock seamless collaboration | Edit the same file with your team |
| Claims | No inflated significance ("a new era", "the future of") and no unsupported social proof ("trusted by thousands"). Name the evidence or remove the claim. | Industry-leading security | Data is encrypted at rest `[data needed: algorithm and key management]` |
| Attribution | No anonymous authority ("experts say"). Name the source or remove it. | Studies show | The usability study of `[date]` (link) found |
| Actor | Name the actor when it is known. A passive sentence is acceptable when the actor is unknown or irrelevant. | The request was rejected | The administrator rejected the request |
| Openers and closers | No announcements ("here is what you need to know"), no time clichés ("in today's fast-paced world"), no closing pleasantries. Start with the subject. | Let's dive into the settings | The settings page has three sections |
| Structure | Use as many list items as the content has. Avoid the habit of three. No "not X, but Y" constructions, no strings of fragments for effect, no slogan endings. | Fast. Simple. Secure. | Pages load in under one second on a 4G connection `[data needed: measurement]` |
| Terms | Use the same term for the same thing. Do not rotate synonyms. | user, member, customer for one role | user |
| Hedging | One qualifier at most. | might possibly help | may help |
| Formatting | Sentence case in headings and list items. Bold only for interface labels the reader must find. No emoji in headings or lists. No quotation marks for emphasis. | **Fast** Results | Fast results |
| Filler | Remove "in order to", "due to the fact that", "it is important to note that". | In order to save | To save |

## Interface text

| Element | Rule |
|---|---|
| Buttons and calls to action | Name the action and its object: "Create report", "Download invoice". Not "Get started", "Learn more", "Try now", "Submit". |
| Empty states | State why the view is empty and what the user can do: "No invoices for March. Change the date range or create an invoice." |
| Error messages | State what happened, why, if known, and how to fix it. No blame and no humor. |
| Loading text | Name what is loading when it takes longer than one second: "Loading invoices". The indicator and timing follow [PAT-004]. |
| Labels | Every field has a visible label. Placeholder text is an example, never the label. |
| Voice | Present tense and active voice. Address the user as "you". |
| End punctuation | No period at the end of buttons, labels, headings, menu items or one-phrase tooltips. No exclamation marks in interface text. |
| Links | Link text names the destination or the action: "View billing history". Not "click here" or "read more". |
| Location | No directional words such as "above", "below" or "on the right". Refer to the element by its name. |
| Onboarding | Guidance states what the user can do afterward, how many steps it takes and how long ([PAT-004]). |
| Commit buttons | Pages and drawers that save data use the commit labels in [PAT-002]: Update, Submit, Create, Create and new. |
| Commands and shortcuts | A command palette result uses the same label as the button or menu item for the same action ([PAT-005]). Shortcuts name the keys joined by a plus sign: Ctrl+S. |
| Saved views | View names say what the view shows: "Contracts due this quarter", not "My view 2". |
| AI responses | Generated text follows [PAT-003]: sources named, uncertainty stated, no invented data. |
| Menus | A menu button that shows only an icon has the accessible name "Menu" or a more specific name. |
| Placeholders in examples | Stories and documentation examples use clearly fictional data marked as such, or `[data needed]`. They never show realistic invented customers, metrics or testimonials ([QA-003] [DQ-01]). |

## Code comments

1. A comment explains why: a business rule, a constraint, a workaround, a security or performance trade-off, an API contract, an edge case or a license note.
2. Remove comments that restate the code, narrate steps ("Step 1"), label blocks without information ("main logic"), repeat a function signature, or mark the end of a block.
3. A TODO names the task and links an issue.
4. One line per comment, two at most. One comment per logical block, not per line.
5. No decorative separators or emoji.
6. A change that cleans up comments changes only comments: no code, identifier, import or formatting changes in the same commit.

## Writing process

1. Draft: write from the source material only.
2. Check: answer two questions in writing. Which phrases read as stock text? Which statements are not supported by the source?
3. Revise: fix both lists. Search the final text for em dashes and en dashes.

The author runs these steps. The reviewer of the pull request checks the result as part of the delivery gate ([QA-004] block 5).

<!-- link targets: written by scripts/doctrace.py links -->

[DQ-01]: ../04-quality/QA-003-design-quality-rules.md#dq-01
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
