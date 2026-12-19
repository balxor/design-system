---
id: DOC-001
title: Documentation standard
version: 2.0.0
status: approved
owner: Product Manager (core)
last_reviewed: 2026-12-20
depends_on: [GOV-002@1.1.1, DS-002@1.2.1]
related: [CMP-001, CON-001, DOC-002, DOC-003, DOC-004, DS-001, ENG-001, ENG-002, ENG-003, FND-001, FND-002, FND-003, GOV-001, GOV-004, QA-002, QA-003]
---

# Documentation standard

## Scope

This standard applies to every document under `docs/` in this repository. Asset guidance on the documentation site (usage, style, code and accessibility pages for every component and pattern) follows the same writing rules but not the front matter rules.

## Identifiers and files

- Each document has a permanent identifier: a prefix and a three-digit number. Prefixes: `DS` system, `GOV` governance, `CON` contribution, `FND` foundations, `QA` quality, `ENG` engineering, `REL` release, `DOC` documentation, `REF` reference, `GLO` glossary, `PAT` patterns and page templates, `CMP` components.
- The file name starts with the identifier, followed by a short slug: `FND-003-themes.md`.
- An identifier is never reused. A retired document keeps its file with `status: deprecated` and a pointer to its replacement.

## Front matter

Every document starts with this block:

```yaml
---
id: FND-003
title: Themes
version: 1.2.0
status: approved            # draft | approved | deprecated
owner: Design Lead (core)   # a role from GOV-001
last_reviewed: 2026-12-15
depends_on: [FND-001@1.5.0, FND-002@1.7.0]
related: [ENG-001]
---
```

| Field | Rule |
|---|---|
| `id` | Unique. Matches the file name prefix. |
| `version` | Semantic version of the document. See versioning below. |
| `status` | `draft`, `approved` or `deprecated`. Only `approved` documents are in force. |
| `owner` | The role accountable for the content. |
| `depends_on` | The documents whose content this document derives from, each pinned to the version it was last reviewed against. A change to an upstream document requires review of this one. |
| `related` | Documents this one refers to without deriving from them. Changes are reported but do not block. |
| `root` | `true` only for [DS-001]. Every other document must have at least one `depends_on` entry. |

## Dependency or related

Use `depends_on` when a change in the other document can make this document wrong. Example: [FND-003] depends on [FND-002] because a new color token needs a value in every theme.

Use `related` when this document only points to the other one for context. Example: [CON-001] mentions [QA-002] as the place where CI checks are listed.

Every document identifier mentioned in the body must appear in `depends_on` or `related`. CI enforces this, so a link in the text is always visible in the traceability matrix.

## Links

Every code in the text of a document is a link: a document identifier such as [DOC-004], a decision such as [DEC-071] and a quality rule such as [DQ-01]. The author writes the plain code and runs `python scripts/doctrace.py links`. The command puts the code in square brackets and writes the link targets at the end of the file, below a comment that marks them. The targets are never edited by hand.

Not linked: front matter, headings, code, and a document's own identifier. [DOC-002] links the identifiers that the front matter holds. The guidance for coding agents keeps plain codes, because agents find the documents through its index ([ENG-003]).

A document that names a decision declares [GOV-004], and a document that names a quality rule declares [QA-003].

## Document versioning

| Change | Version |
|---|---|
| A rule is added, removed or changed in a way that changes what someone must do | Major |
| A rule is clarified or extended without changing existing obligations | Minor |
| Wording, typo or formatting only | Patch |

Any change to the body requires a version change. A change of the `depends_on` pins or of the link targets alone does not.

## Writing rules

[DOC-004] defines the writing rules for all text. Documents in this repository also follow these rules:

- Professional English, plain and direct. Short sentences.
- State rules as obligations: who does what, when.
- Name the actor. Use the role names from [GOV-001].
- One rule lives in one document. Other documents link to it by identifier instead of repeating it. A document that describes a part that does not exist yet says so ([ENG-002]).
- No figurative language, marketing language or rhetorical framing.
- Tables for structured rules; numbered lists for ordered steps.
- State every rule and value in full in DTrust terms. Documents do not name or link other design systems as their source ([GOV-004] [DEC-061]).

## Traceability

[DOC-002] is the traceability matrix. It is generated from front matter and must never be edited by hand. [DOC-003] defines how a change is traced to every affected document.

<!-- link targets: written by scripts/doctrace.py links -->

[CON-001]: ../02-contribution/CON-001-contribution-model.md
[DEC-061]: ../01-governance/GOV-004-decision-log.md#dec-061-documents-state-dtrust-rules-on-their-own
[DEC-071]: ../01-governance/GOV-004-decision-log.md#dec-071-codes-in-documents-are-links
[DOC-002]: DOC-002-traceability-matrix.md
[DOC-003]: DOC-003-change-impact-procedure.md
[DOC-004]: DOC-004-writing-standard.md
[DQ-01]: ../04-quality/QA-003-design-quality-rules.md#dq-01
[DS-001]: ../00-system/DS-001-system-overview.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[ENG-003]: ../05-engineering/ENG-003-coding-agent-guidance.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[GOV-001]: ../01-governance/GOV-001-operating-model.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
