---
id: DOC-003
title: Change impact procedure
version: 2.0.0
status: approved
owner: Product Manager (core)
last_reviewed: 2026-12-20
depends_on: [DOC-001@2.0.0, GOV-002@1.1.1]
related: [DOC-002, DS-001, ENG-001, FND-001, FND-002, FND-003, GOV-004, REL-002]
---

# Change impact procedure

## Purpose

This procedure makes sure that a change to one document reaches every document that depends on it, directly or through other documents. `scripts/doctrace.py` enforces it locally and in CI.

## How impact is computed

Front matter `depends_on` entries form a directed graph: an edge from A to B means A derives from B. When B changes, every document with a path to B is impacted.

- Direct dependents: documents that list B in `depends_on`. CI blocks the change until each of them is reviewed.
- Transitive dependents: documents that depend on a direct dependent, at any depth. CI reports them with the full path. They become blocking only when the review of a direct dependent changes its content and bumps its version; the check then repeats one level further.
- Related documents: listed as advisory.

The review therefore continues one level further each time a dependent document changes, and stops at the first level where no content changes.

## Procedure for an author

1. Before editing, list the impact:

   ```
   python scripts/doctrace.py impact FND-002
   ```

   The output lists each impacted document, its owner, its depth and the dependency path.

2. Edit the document, bump its version and write the links ([DOC-001]):

   ```
   python scripts/doctrace.py links
   ```

3. Run the validator:

   ```
   python scripts/doctrace.py validate
   ```

   Each direct dependent now fails with a message such as `FND-003 pins FND-002@1.7.0 but FND-002 is at 1.8.0`.

4. For each failing dependent, read the change and decide:
   - No content change needed: update the pin to the new version. Do not bump the dependent's version.
   - Content change needed: edit the dependent, bump its version and update the pin. Run `validate` again; the dependents of that document now fail in turn.

5. Repeat step 4 until `validate` passes.

6. Regenerate the matrix:

   ```
   python scripts/doctrace.py matrix
   ```

7. Open a pull request. The description lists every document reviewed and whether it was changed or only re-pinned. Each document owner reviews their documents (CODEOWNERS assigns them).

## What CI checks

The `docs-traceability` workflow runs on every pull request that touches `docs/` or `scripts/doctrace.py`:

| Check | Fails when |
|---|---|
| `validate` | Front matter is missing or invalid; an identifier is unknown or duplicated; a pin is outdated; a body mentions an undeclared identifier; a code is not a link, or a link leads to a missing file or heading; a cycle exists; a document cannot be reached from [DS-001] (an isolated document). |
| `check --base` | A document body changed without a version change; a direct dependent of a changed document pins an outdated version. It also prints the full transitive impact report into the job log. |
| `matrix --check` | [DOC-002] does not match the generated output. |

## Token source and foundation documents

Each file in `tokens/` pins the version of the foundation document it implements ([FND-001]). The `tokens` workflow runs `npm run tokens:check`, which fails when:

- a foundation document has a new version and a token file still pins the old one;
- a value in a foundation document table differs from the token source, such as a spacing step, a type size or an easing curve;
- a token in the source does not appear in its foundation document.

When a foundation document changes, the author reviews the token file that pins it. If the values are still correct, the author updates the pin only. If not, the author changes the tokens in the same pull request and rebuilds the outputs ([ENG-001]). A token change that alters a documented value follows the same path in the other direction: the document is updated and its version bumped in the same pull request.

## Changes that start outside this repository

A decision record ([GOV-004]), a token change ([FND-001]) or a release ([REL-002]) can require a document change. The person who makes that change opens the documentation pull request in the same sprint and links it from the decision record, token pull request or release notes.

<!-- link targets: written by scripts/doctrace.py links -->

[DOC-001]: DOC-001-documentation-standard.md
[DOC-002]: DOC-002-traceability-matrix.md
[DS-001]: ../00-system/DS-001-system-overview.md
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[REL-002]: ../06-release/REL-002-release-process.md
