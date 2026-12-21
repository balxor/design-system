---
id: ENG-003
title: Coding agent guidance
version: 1.3.1
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-20
depends_on: [ENG-002@1.22.0, CMP-001@2.42.0, QA-001@1.7.0, QA-003@2.2.0, DOC-004@1.4.1, FND-003@1.7.0, FND-007@2.17.0, PAT-001@1.5.2]
related: [CON-004, DOC-001, DOC-003, GOV-003, GOV-004, QA-002, QA-004, REL-002]
---

# Coding agent guidance

## Purpose

Product teams write interface code with coding agents such as Claude Code, OpenAI Codex, Gemini CLI, GitHub Copilot, OpenCode, Hermes Agent, DeepSeek Harness and CodeWhale. [QA-003] and [DOC-004] already apply to work produced with such tools. This document defines how the DTrust rules reach the agent in a product repository, so that the agent uses the DTrust packages and documents instead of writing its own components, colors and text.

The guidance does not replace review. Interface code written by an agent passes the delivery gate in [QA-004] in the same way as code written by a person.

## Sources

The guidance is kept in one place, the `@balxor/agents` package in `packages/agents/` ([ENG-002]).

| File | Content | Edited by |
|---|---|---|
| `src/core.md` | The rules an agent follows on every change a user will see. Each rule names the document it summarizes. | Engineering Lead (core) |
| `src/workflow.md` | The steps for building a screen. | Engineering Lead (core) |
| `src/guidance.md` | The template of the full guidance: setup, workflow, gaps, component index and document index. | Engineering Lead (core) |
| `src/skill.md` | The template of the agent skill. | Engineering Lead (core) |
| `src/openai.yaml` | The name, short description and starting prompt that Codex shows for the skill. | Engineering Lead (core) |
| `dist/DTRUST.md` | The full guidance. | Generated |
| `dist/SKILL.md` | The agent skill, in the Agent Skills format: a `SKILL.md` file with a name and a description. | Generated |

`npm run agents:build` runs `scripts/agents/build.mjs`, which writes the two generated files from the sources above and from:

- the front matter of every document in `docs/`, for the document index,
- the export lines of `@balxor/react` and `@balxor/react/labs`, each of which names its specification in a comment, for the component index,
- the status column of the inventory in [CMP-001], for the lifecycle status of each component.

The published package also ships a copy of `docs/` in `dist/docs/`. The copy is made when the package is packed and is not committed.

## Files in a product repository

The command line tool `dtrust-agents` writes these files into the product repository. Each agent reads the files it knows, so every listed agent reaches the same rules.

| File | Written as | Read by |
|---|---|---|
| `.dtrust/DTRUST.md` | Whole file, owned by the tool | Every agent, through the files below |
| `.dtrust/docs/` | Copy of the DTrust documents, owned by the tool | Every agent, through the paths in the guidance |
| `AGENTS.md` | Marked section with the rules | OpenAI Codex, OpenCode, GitHub Copilot, Hermes Agent, DeepSeek Harness and CodeWhale. Gemini CLI reads it when the setting `context.fileName` lists it. |
| `CLAUDE.md` | Marked section that imports `.dtrust/DTRUST.md` | Claude Code |
| `GEMINI.md` | Marked section that imports `.dtrust/DTRUST.md` | Gemini CLI |
| `.github/copilot-instructions.md` | Marked section with the rules | GitHub Copilot in VS Code and the Copilot coding agent |
| `.claude/skills/dtrust/SKILL.md` | Whole file, owned by the tool | Claude Code. OpenCode, GitHub Copilot and CodeWhale also read skills from this folder. |
| `.agents/skills/dtrust/SKILL.md` | Whole file, owned by the tool | The tools under "The skill in each tool", and Gemini CLI |
| `.agents/skills/dtrust/agents/openai.yaml` | Whole file, owned by the tool | OpenAI Codex |
| `.hermes.md` | Marked section with the rules, only when the file exists | Hermes Agent, which loads `.hermes.md` instead of `AGENTS.md` when both exist |

### The skill in each tool

One skill serves every tool that reads the shared skills folder `.agents/skills/`.

| Tool | Reads the skill from | Before the first use |
|---|---|---|
| OpenAI Codex | `.agents/skills/` | No step |
| OpenCode | `.agents/skills/` and `.claude/skills/` | No step |
| GitHub Copilot | `.agents/skills/` and `.claude/skills/` | No step |
| Hermes Agent | `.agents/skills/` | Run `hermes skills trust` once in the repository |
| DeepSeek Harness | `.agents/skills/` | No step |
| CodeWhale | `.agents/skills/` and `.claude/skills/` | Run `/trust on --save` once in the repository |

CodeWhale is the current name of deepseek-tui. Hermes Agent and CodeWhale do not load the skills of a repository until the user trusts the repository. `AGENTS.md` carries the rules in the meantime.

Some of these tools also have a folder of their own, such as `.github/skills/`, `.opencode/skills/`, `.hermes/skills/`, `.dsh/skills/` and `.codewhale/skills/`. The tool `dtrust-agents` writes no copy there, because each of these tools would then have two copies of the same skill to choose from.

### Marked sections

A marked section sits between `<!-- dtrust-agents:begin -->` and `<!-- dtrust-agents:end -->`. The tool replaces only the text between the markers and keeps the product team's own text in the file.

For a tool that takes pasted instructions only, such as ChatGPT in a browser, `npx dtrust-agents print rules` or `npx dtrust-agents print guidance` writes the text to standard output.

The file names were checked against the documentation of each tool on 2026-12-20. The files have not been tried inside each tool. When a tool changes the files it reads, the Engineering Lead (core) updates the tool and this table in the same change.

## Use in a product repository

The product repository first gets access to the package registry, as described in [ENG-002]. A product engineer then runs these commands at the root of the product repository and commits the result:

```
npm install --save-dev @balxor/agents
npx dtrust-agents init
```

| Command | Effect |
|---|---|
| `init`, `update` | Writes or refreshes every file above and prints which tools read the skill and which need a step first. Running it twice gives the same result. |
| `check` | Exits with code 1 when a written file differs from the installed version of `@balxor/agents`. Products add it to their CI. |
| `remove` | Deletes the files the tool owns and the marked sections, and keeps the rest of each file. |
| `print rules`, `print guidance`, `print skill` | Writes one part to standard output. |

`--skip` leaves out targets by name: `agents`, `claude`, `gemini`, `copilot`, `skills`, `hermes`. `--dir` sets the repository root.

After an upgrade of `@balxor/agents`, the product engineer runs `npx dtrust-agents update` and commits the changes in the same pull request as the upgrade.

## Rules

1. The rules in `src/core.md` summarize documents and name them. They add no rule of their own. A new rule is first added to the document that owns it ([DOC-001]), then summarized here.
2. When a document in `depends_on` changes, the Engineering Lead (core) reviews `src/core.md` and the templates against it in the same pull request ([DOC-003]).
3. After a change to `docs/`, to the entry points of `@balxor/react` or to `packages/agents/src/`, the author runs `npm run agents:build` and commits the generated files.
4. The build fails when the guidance names a document that does not exist, or when an export line of `@balxor/react` names no specification.
5. `@balxor/agents` is released with the other packages ([REL-002]), so the guidance a product receives matches the component version it installs.
6. The guidance is delivered as files in the product repository. Files work with every listed agent and offline, and the product team reviews them in its own pull requests. [GOV-004], [DEC-060], records why DTrust does not run a server for the guidance.

## Verification

CI runs `node scripts/agents/build.mjs --check` in the documentation workflow (`.github/workflows/docs-traceability.yml`) and fails when the committed guidance differs from a fresh build. The tests in `packages/agents/agents.test.ts` run with the other tests ([QA-002]) and check that:

- the committed guidance matches a fresh build,
- the component index names every export of `@balxor/react`,
- the skill has a name and a description,
- the skill is written to the shared folder and to no folder of a single tool, and this document names every tool in the list that `init` prints,
- `init` writes every file, keeps the product team's text and gives the same result when run twice,
- `check` reports an edited section, a missing file and a changed document,
- the Hermes section is written only when `.hermes.md` exists,
- `--skip` leaves out the named files,
- `remove` restores the product team's text, with its line endings, and deletes the files the tool wrote.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[DEC-060]: ../01-governance/GOV-004-decision-log.md#dec-060-guidance-for-coding-agents-in-product-repositories
[DOC-001]: ../07-documentation/DOC-001-documentation-standard.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[ENG-002]: ENG-002-package-architecture.md
[GOV-004]: ../01-governance/GOV-004-decision-log.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-002]: ../06-release/REL-002-release-process.md
