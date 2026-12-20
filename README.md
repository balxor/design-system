# DTrust Design System

This repository documents how the DTrust Design System is governed, built, verified, released and supported, and holds its design tokens. The documents describe process and rules; they do not contain interface mockups.

Start with [DS-001 System overview](docs/00-system/DS-001-system-overview.md).

## Documents

| Area | Document |
|---|---|
| System | [DS-001 System overview](docs/00-system/DS-001-system-overview.md) |
| | [DS-002 Principles](docs/00-system/DS-002-principles.md) |
| Governance | [GOV-001 Operating model](docs/01-governance/GOV-001-operating-model.md) |
| | [GOV-002 Governance and decision rights](docs/01-governance/GOV-002-governance-and-decision-rights.md) |
| | [GOV-003 Support and intake](docs/01-governance/GOV-003-support-and-intake.md) |
| | [GOV-004 Decision log](docs/01-governance/GOV-004-decision-log.md) |
| Contribution | [CON-001 Contribution model](docs/02-contribution/CON-001-contribution-model.md) |
| | [CON-002 Asset lifecycle](docs/02-contribution/CON-002-asset-lifecycle.md) |
| | [CON-003 Definition of done](docs/02-contribution/CON-003-definition-of-done.md) |
| | [CON-004 Labs](docs/02-contribution/CON-004-labs.md) |
| Foundations | [FND-001 Token architecture](docs/03-foundations/FND-001-token-architecture.md) |
| | [FND-002 Color tokens](docs/03-foundations/FND-002-color-tokens.md) |
| | [FND-003 Themes](docs/03-foundations/FND-003-themes.md) |
| | [FND-004 Spacing and layout](docs/03-foundations/FND-004-spacing-and-layout.md) |
| | [FND-005 Typography](docs/03-foundations/FND-005-typography.md) |
| | [FND-006 Motion](docs/03-foundations/FND-006-motion.md) |
| | [FND-007 Icons](docs/03-foundations/FND-007-icons.md) |
| | [FND-008 Data visualization](docs/03-foundations/FND-008-data-visualization.md) |
| Quality | [QA-001 Accessibility standard](docs/04-quality/QA-001-accessibility-standard.md) |
| | [QA-002 Testing strategy](docs/04-quality/QA-002-testing-strategy.md) |
| | [QA-003 Design quality rules](docs/04-quality/QA-003-design-quality-rules.md) |
| | [QA-004 Design brief and delivery gate](docs/04-quality/QA-004-design-brief-and-delivery-gate.md) |
| Engineering | [ENG-001 Design-to-code workflow](docs/05-engineering/ENG-001-design-to-code-workflow.md) |
| | [ENG-002 Package architecture](docs/05-engineering/ENG-002-package-architecture.md) |
| | [ENG-003 Coding agent guidance](docs/05-engineering/ENG-003-coding-agent-guidance.md) |
| Release | [REL-001 Versioning and stability](docs/06-release/REL-001-versioning-and-stability.md) |
| | [REL-002 Release process](docs/06-release/REL-002-release-process.md) |
| | [REL-003 Support lifecycle](docs/06-release/REL-003-support-lifecycle.md) |
| | [REL-004 Deprecation and migration](docs/06-release/REL-004-deprecation-and-migration.md) |
| Documentation | [DOC-001 Documentation standard](docs/07-documentation/DOC-001-documentation-standard.md) |
| | [DOC-002 Traceability matrix](docs/07-documentation/DOC-002-traceability-matrix.md) |
| | [DOC-003 Change impact procedure](docs/07-documentation/DOC-003-change-impact-procedure.md) |
| | [DOC-004 Writing standard](docs/07-documentation/DOC-004-writing-standard.md) |
| Patterns | [PAT-001 Page templates](docs/09-patterns/PAT-001-page-templates.md) |
| | [PAT-002 Save and collection patterns](docs/09-patterns/PAT-002-save-and-collection-patterns.md) |
| | [PAT-003 AI interaction patterns](docs/09-patterns/PAT-003-ai-interaction-patterns.md) |
| | [PAT-004 Wait and onboarding patterns](docs/09-patterns/PAT-004-wait-and-onboarding-patterns.md) |
| | [PAT-005 Command palette and keyboard shortcuts](docs/09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md) |
| | [PAT-006 Forms](docs/09-patterns/PAT-006-forms.md) |
| | [PAT-007 Filtering](docs/09-patterns/PAT-007-filtering.md) |
| | [PAT-008 Dialogs](docs/09-patterns/PAT-008-dialogs.md) |
| | [PAT-009 Notifications](docs/09-patterns/PAT-009-notifications.md) |
| | [PAT-010 Disabled and read-only states](docs/09-patterns/PAT-010-disabled-and-read-only-states.md) |
| | [PAT-011 Overflow content](docs/09-patterns/PAT-011-overflow-content.md) |
| Components | [CMP-001 Component inventory](docs/10-components/CMP-001-component-inventory.md) |
| Reference | [GLO-001 Glossary](docs/08-reference/GLO-001-glossary.md) |

## Storybook

The components can be tried in the browser at https://balxor.github.io/design-system/. Every component has a playground story, and the toolbar switches between the four themes. The page is updated after every push to `main` ([ENG-001]).

## Install the packages

The packages are published to GitHub Packages under the scope `@balxor` ([ENG-002]). GitHub asks for a token on every installation, also for public packages.

1. Create a [personal access token (classic)](https://github.com/settings/tokens/new?scopes=read:packages&description=DTrust%20packages) with the scope `read:packages`, and put it in the environment variable `GITHUB_PACKAGES_TOKEN`. Do not commit the token.

2. Add an `.npmrc` file to the root of the product repository:

   ```
   @balxor:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
   ```

3. Install the packages:

   ```
   npm install @balxor/react @balxor/styles @balxor/icons @balxor/tokens
   ```

4. Import the styles once, then use the components:

   ```tsx
   import '@balxor/styles';
   import { preview_Button as Button } from '@balxor/react';
   ```

## Design tokens

The token source is in `tokens/`, written in the W3C Design Tokens Community Group format ([FND-001]). The build writes the `@balxor/tokens` package to `packages/tokens/dist/`: CSS custom properties for all four themes, Sass variables, JavaScript with TypeScript declarations and a Tailwind CSS theme.

Requires Node.js 22 or later.

```
npm ci
npm run tokens:build
npm run tokens:check
```

`tokens:check` checks the token structure, the contrast pairings in every theme, the document pins, the values written in the foundation documents and the token names in every component specification. The workflow is in [ENG-001](docs/05-engineering/ENG-001-design-to-code-workflow.md). CI runs the build and the check on every pull request that touches tokens or foundation documents (`.github/workflows/tokens.yml`), and fails when the committed outputs differ from a fresh build.

## Components

`@balxor/react` holds the components; those in Preview are exported with the `preview_` prefix ([REL-001]). `@balxor/react/labs` is the entry point for components in Discovery ([CON-004]). It holds ten components at present, [CMP-058] to [CMP-067]. `@balxor/styles` holds their CSS and fonts, and `@balxor/icons` the icons. Products built with Tailwind CSS v4 import the theme in `@balxor/tokens/tailwind` ([ENG-002]). The inventory and the specification of each component are in [CMP-001](docs/10-components/CMP-001-component-inventory.md). `apps/pilot` holds five pilot pages built only from these packages: Security overview, the default ([DEC-037]), Contracts overview at `?page=contracts` ([DEC-016]), Service health at `?page=services` ([DEC-053]), Maintenance schedule at `?page=maintenance` ([DEC-065]) and Detection rules at `?page=rules` ([DEC-072]).

```
npm test
npm run typecheck
npm run storybook
npm run vrt
npm run pilot:dev
```

`npm run vrt` compares screenshots of every Storybook story with the baselines in `tests/vrt/__screenshots__`. It needs Docker and a fresh `npm run storybook:build`, and `npm run vrt:update` replaces the baselines after an intended change ([QA-002]).

CI runs the type check, the tests, the Storybook build, the visual regression tests, the pilot build and an installation of the packages in an empty product on every pull request that touches the packages (`.github/workflows/packages.yml`). A version tag publishes the packages (`.github/workflows/publish.yml`, [REL-002]).

## Traceability

Every document declares the documents it depends on, pinned to a version, in its front matter. `scripts/doctrace.py` uses these declarations to:

- block a change when a dependent document has not been reviewed against it,
- list every document affected by a change, directly or transitively, with the dependency path,
- reject isolated documents, undeclared references, dependency cycles, codes without a link and broken links,
- generate the traceability matrix in [DOC-002].

Requires Python 3.10 or later. No packages to install.

```
python scripts/doctrace.py links
python scripts/doctrace.py validate
python scripts/doctrace.py impact FND-002
python scripts/doctrace.py check --base origin/main
python scripts/doctrace.py matrix
```

The procedure is in [DOC-003](docs/07-documentation/DOC-003-change-impact-procedure.md). CI runs the same checks on every pull request (`.github/workflows/docs-traceability.yml`).

## How to use with AI agents

Product teams that write interface code with a coding agent install `@balxor/agents` in the product repository. The agent then builds screens from the DTrust components, tokens, icons and rules instead of writing its own ([ENG-003]).

1. Give the repository access to the registry, as in [Install the packages](#install-the-packages). Then install the package and write the guidance:

   ```
   npm install --save-dev @balxor/agents
   npx dtrust-agents init
   ```

2. Commit the files it writes. Text that the team already has in these files stays as it is; the tool changes only the section between its markers.

   | File | Read by |
   |---|---|
   | `AGENTS.md` | OpenAI Codex, OpenCode, GitHub Copilot, Hermes Agent, DeepSeek Harness and CodeWhale |
   | `CLAUDE.md` and `.claude/skills/dtrust/SKILL.md` | Claude Code |
   | `GEMINI.md` | Gemini CLI |
   | `.github/copilot-instructions.md` | GitHub Copilot in VS Code |
   | `.agents/skills/dtrust/` | The same skill for OpenAI Codex, OpenCode, GitHub Copilot, Hermes Agent, DeepSeek Harness, CodeWhale and Gemini CLI |
   | `.dtrust/DTRUST.md` and `.dtrust/docs/` | Every agent, through the files above: the full guidance, the component index and a copy of the DTrust documents |

   Two tools load the skills of a repository only after you trust it. Run the command once in the repository:

   | Tool | Command |
   |---|---|
   | Hermes Agent | `hermes skills trust` |
   | CodeWhale | `/trust on --save` |

3. Ask the agent for the screen as usual, for example "Build the contracts overview page". It reads the guidance before it writes interface code. Review its work against the delivery gate in [QA-004](docs/04-quality/QA-004-design-brief-and-delivery-gate.md), as for any other change.

4. Add the check to the product's CI. It fails when the guidance differs from the installed version:

   ```
   npx dtrust-agents check
   ```

5. After an upgrade of `@balxor/agents`, run `npx dtrust-agents update` and commit the result with the upgrade.

For ChatGPT in a browser and other tools that only take pasted instructions, print the rules and paste them into the tool:

```
npx dtrust-agents print rules
```

`--skip` leaves out files the team does not want, for example `npx dtrust-agents init --skip gemini,copilot`. `npx dtrust-agents remove` takes everything out again.

Maintainers of this repository: the guidance is generated from the documents and the `@balxor/react` exports. After a change to either, run `npm run agents:build` and commit `packages/agents/dist/`. CI fails when the committed guidance differs from a fresh build (`npm run agents:check`).

Author: Kenshin Himura, DTrust.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-058]: docs/10-components/CMP-058-condition-builder.md
[CMP-067]: docs/10-components/CMP-067-count-badge.md
[CON-004]: docs/02-contribution/CON-004-labs.md
[DEC-016]: docs/01-governance/GOV-004-decision-log.md#dec-016-component-pilot-and-its-findings
[DEC-037]: docs/01-governance/GOV-004-decision-log.md#dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-053]: docs/01-governance/GOV-004-decision-log.md#dec-053-trace-waterfall-and-service-map
[DEC-065]: docs/01-governance/GOV-004-decision-log.md#dec-065-six-components-for-page-structure-schedules-and-history
[DEC-072]: docs/01-governance/GOV-004-decision-log.md#dec-072-ten-components-for-rules-people-places-and-guidance
[DOC-002]: docs/07-documentation/DOC-002-traceability-matrix.md
[ENG-001]: docs/05-engineering/ENG-001-design-to-code-workflow.md
[ENG-002]: docs/05-engineering/ENG-002-package-architecture.md
[ENG-003]: docs/05-engineering/ENG-003-coding-agent-guidance.md
[FND-001]: docs/03-foundations/FND-001-token-architecture.md
[QA-002]: docs/04-quality/QA-002-testing-strategy.md
[REL-001]: docs/06-release/REL-001-versioning-and-stability.md
[REL-002]: docs/06-release/REL-002-release-process.md
