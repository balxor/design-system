---
id: GOV-004
title: Decision log
version: 1.81.0
status: approved
owner: Design System Lead
last_reviewed: 2026-12-21
depends_on: [GOV-002@1.1.1]
related: [CMP-001, CMP-002, CMP-003, CMP-004, CMP-005, CMP-006, CMP-007, CMP-008, CMP-009, CMP-010, CMP-011, CMP-012, CMP-013, CMP-014, CMP-015, CMP-016, CMP-017, CMP-018, CMP-019, CMP-020, CMP-021, CMP-022, CMP-023, CMP-024, CMP-025, CMP-026, CMP-027, CMP-028, CMP-029, CMP-030, CMP-031, CMP-032, CMP-033, CMP-034, CMP-035, CMP-036, CMP-037, CMP-038, CMP-039, CMP-040, CMP-041, CMP-042, CMP-043, CMP-044, CMP-045, CMP-046, CMP-047, CMP-048, CMP-049, CMP-050, CMP-051, CMP-052, CMP-053, CMP-054, CMP-055, CMP-056, CMP-057, CMP-058, CMP-059, CMP-060, CMP-061, CMP-062, CMP-063, CMP-064, CMP-065, CMP-066, CMP-067, CMP-068, CMP-069, CMP-070, CMP-071, CON-001, CON-002, CON-003, CON-004, DOC-001, DOC-002, DOC-003, DOC-004, DS-001, DS-002, ENG-001, ENG-002, ENG-003, FND-001, FND-002, FND-003, FND-004, FND-005, FND-006, FND-007, FND-008, GLO-001, GOV-001, GOV-003, PAT-001, PAT-002, PAT-003, PAT-004, PAT-005, PAT-006, PAT-007, PAT-008, PAT-009, PAT-010, PAT-011, QA-001, QA-002, QA-003, QA-004, REL-001, REL-002, REL-004]
---

# Decision log

This log holds every decision record required by [GOV-002]. Records are never deleted. A record that is replaced is marked `superseded by DEC-NNN`.

## Record format

```
### DEC-NNN Title
- Date:
- Status: proposed | accepted | superseded by DEC-NNN | rejected
- Owner:
- Consulted:
- Context:
- Options:
- Decision:
- Principle applied (DS-002):
- Documents changed:
```

## Records

### DEC-001 Adopt a proven operating framework
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: Design System Core Team
- Context: DTrust needs a defined way to run its design system: who owns assets, how assets mature, how releases ship and how changes are traced.
- Options: build a process from scratch; adopt a proven operating framework for enterprise design systems and adapt it.
- Decision: adopt a proven operating framework and adapt it to DTrust. The DTrust documents state every rule in full, so no outside source is needed to read them ([DEC-061]).
- Principle applied ([DS-002]): P5 Consistency, P6 Traceability.
- Documents changed: all documents at version 1.0.0.

### DEC-002 Enforce document traceability in CI
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: Engineering lead (core)
- Context: Documents that change without updating the documents that depend on them become inconsistent.
- Options: manual review checklist; front matter dependencies checked by a script in CI.
- Decision: every document declares pinned upstream versions in front matter. `scripts/doctrace.py` blocks merges when a pin is outdated and reports the full transitive impact.
- Principle applied ([DS-002]): P6 Traceability.
- Documents changed: [DOC-001], [DOC-002], [DOC-003].

### DEC-003 Brand color
- Date: 2026-12-15
- Status: superseded by [DEC-079]
- Owner: Betha
- Consulted: none
- Context: [FND-002] needs DTrust brand values for the primitive palette before the first Stable release.
- Options: define a palette from scratch; use an established ten-grade enterprise palette with blue as the brand hue.
- Decision: blue is the DTrust brand color. The primitive palette uses an established ten-grade enterprise palette for every hue, and the blue ramp is the brand ramp.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-002] 1.1.0. [FND-003] reviewed, no content change.

### DEC-004 Typeface
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: [FND-005] needs a typeface for interface text and code.
- Options: IBM Plex; another open source family.
- Decision: IBM Plex Sans for interface text and IBM Plex Mono for code.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-005] 1.1.0.

### DEC-005 Code frameworks and supporting libraries
- Date: 2026-12-15
- Status: accepted; the framework list is replaced by [DEC-020]
- Owner: DTrust
- Consulted: none
- Context: [ENG-002] needs the frameworks for which DTrust ships component packages.
- Options: React only; React and Web Components; React, Web Components, Angular and Vue.
- Decision: DTrust ships and supports component packages for React, Web Components, Angular and Vue. React is the reference implementation: a component is specified, built and reviewed in React first, and the other packages match its API and behavior. DTrust also approves supporting libraries for needs the frameworks do not cover. The first approved library is elkjs, for automatic layout of flow and topology diagrams.
- Principle applied ([DS-002]): P3 Modular and flexible, P5 Consistency.
- Documents changed: [ENG-002] 1.1.0, [ENG-001] 1.1.0, [QA-002] 1.1.0, [CON-003] 1.1.0.

### DEC-006 Role holders
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: [GOV-001] defines roles but does not name who holds them.
- Decision: DTrust holds every role in [GOV-001]: design system owner (Design System Lead), design lead, engineering lead and the accountable party for decisions. Individual names are not assigned. When DTrust assigns a person to a role, a new decision record names the person and [GOV-001] is updated.
- Principle applied ([DS-002]): P1 Open.
- Documents changed: [GOV-001] 1.1.0.

### DEC-007 Product extensions
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: [GOV-001] defines a product extension tier but no extensions exist.
- Decision: no product extension exists at this time. The extension tier stays open: a product group can propose one at any time, and it is created through the decision path for adding a product extension in [GOV-002].
- Principle applied ([DS-002]): P3 Modular and flexible.
- Documents changed: [GOV-001] 1.1.0.

### DEC-008 Design quality rules, delivery gate and writing standard
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: DTrust defined tokens, components and process, but no rules against default, decorative or unverified choices in screens and text. These choices appear in work produced by people and by design and coding assistants.
- Options: rely on review judgment; adopt explicit rules with a pass or fail gate.
- Decision: adopt the design quality rules in three tiers ([QA-003]), a product design brief with three direction levels and a delivery gate with required evidence ([QA-004]), and a writing standard for interface text, documentation and code comments ([DOC-004]). Add shape and elevation tokens ([FND-004]) so that radius and shadow rules can refer to tokens. Raise touch targets to 44 by 44 CSS pixels ([QA-001]).
- Principle applied ([DS-002]): P2 Inclusive, P4 User first, P5 Consistency.
- Documents changed: [QA-003] 1.0.0, [QA-004] 1.0.0, [DOC-004] 1.0.0, [QA-001] 1.1.0, [FND-001] 1.1.0, [FND-004] 1.1.0, [FND-006] 1.1.0, [DOC-001] 1.1.0, [CON-001] 1.1.0, [CON-003] 1.2.0, [DS-001] 1.1.0, [GLO-001] 1.1.0.

### DEC-009 Page templates, interaction patterns, client branding and telemetry
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: DTrust products are enterprise applications with recurring page types, long transactions and AI features. DTrust had no rules for page templates grouped by user goal, page layout types, an explicit save model, collection selection by task, color use in data visualization, AI interaction practices, cobranding and accessibility conformance reporting.
- Options: leave the gaps to product teams; adopt the concepts and express them in DTrust tokens, lifecycle and naming.
- Decision: adopt the concepts as DTrust rules, without a separate layer. The existing DTrust rules stay where they already decide: breakpoints, grid margins, release versioning, the ten-grade palette and the absence of decorative textures. Add usage telemetry with an opt-out; this replaces the earlier choice to collect none.
- Principle applied ([DS-002]): P4 User first, P5 Consistency.
- Documents changed: [PAT-001] 1.0.0, [PAT-002] 1.0.0, [PAT-003] 1.0.0, [CON-002], [CON-003], [FND-002], [FND-003], [FND-004], [QA-001], [DOC-001], [DOC-004], [ENG-002], [DS-001], [GLO-001].

### DEC-010 Wait, onboarding, AI review and AI evaluation
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: DTrust had no rules for loading indicators, onboarding, agent autonomy, AI feedback, review of AI features or evaluation of AI output. Interface text rules, some accessibility details and corner rules were also missing.
- Options: leave the gaps to product teams; adopt the concepts and express them in DTrust documents, components and naming.
- Decision: adopt the concepts as DTrust rules, without a separate layer. Wait and onboarding rules go in a new pattern document, [PAT-004], because [PAT-002] covers saving data. The AI feature review is pass or fail per principle; a scored rubric is not used while DTrust has no dedicated review team. Contrast comes from the standard themes that meet WCAG 2.2 AA; DTrust makes no separate commitment to high contrast or forced colors modes. The existing DTrust rules stay where they already decide: color palette, typeface, spacing scale, corner radius values, elevation and shadows, surface materials, motion curves, icons, token naming and platform-specific guidance.
- Principle applied ([DS-002]): P4 User first, P5 Consistency.
- Documents changed: [PAT-004] 1.0.0, [PAT-003], [QA-001], [QA-002], [QA-004], [CON-003], [DOC-004], [FND-004], [DS-001], [GLO-001].

### DEC-011 Expressive moments, control sizes, command palette, saved views and agent controls
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: A review of DTrust against interface trends for 2025 and 2026 scored it 80 of 100. DTrust scored lowest on visual expression (2 of 5), efficiency for frequent users (2 of 5) and adaptive, role-based views (3 of 5). The default control size was not set in any document. Agent patterns lacked autonomy levels, an intent preview and confidence labels, and there was no written rule for progressive disclosure. Google's published research on expressive design (46 studies, more than 18,000 participants) found that key elements were found faster in expressive layouts. Heavier headings and role-based home pages are common in current enterprise products.
- Options: keep the current flat style and patterns; adopt the visual style of another design system; add limited, rule-bound improvements inside the DTrust tokens and quality rules.
- Decision: add limited, rule-bound improvements and write each one into every layer it affects. Emphasis type ([FND-005]) is allowed on overview templates only and is governed by the energy level of the design brief. Expressive motion is limited to the moments listed in [FND-006] and requires motion level 2 ([QA-004]). Illustrations are allowed in empty states and onboarding. These are purpose gate rules [DQ-17] to [DQ-19] in [QA-003]. Control sizes are `sm`, `md` and `lg`, with a default per screen type and per page template ([FND-004], [PAT-001], [QA-003] [DQ-27]). Add a command palette and keyboard shortcut pattern ([PAT-005]), saved views and role presets ([PAT-002]), autonomy levels, intent previews and confidence labels for agents ([PAT-003]) with matching evaluation checks ([QA-002]), and one primary action per screen with rarely used settings behind a disclosure ([QA-003] [DQ-26]). The limits on blur, glow and shadows ([DQ-12] to [DQ-14]) and the accessibility baseline are unchanged. The existing DTrust rules stay where they already decide: type families, type scale values, motion tokens and control heights.
- Principle applied ([DS-002]): P4 User first, P5 Consistency.
- Documents changed: [PAT-005] 1.1.0, [FND-004] 1.5.0, [FND-005] 1.3.0, [FND-006] 1.3.0, [QA-002] 1.4.0, [QA-003] 2.0.0, [QA-004] 2.0.0, [PAT-001] 1.2.0, [PAT-002] 1.2.0, [PAT-003] 1.3.0, [PAT-004] 1.2.0, [CON-003] 1.5.0, [DOC-004] 1.3.0, [DS-001] 1.4.0, [GLO-001] 1.5.0.

### DEC-012 Corner radius, fixed-width limit and telemetry retention
- Date: 2026-12-15
- Status: accepted; the corner radius part is replaced by [DEC-040]
- Owner: DTrust
- Consulted: none
- Context: Three values were carried over from the first version without review. Square corners on almost every element contributed to the low score for visual expression in the comparison recorded in [DEC-011], and the 2px radius was too small to see. The fixed-width limit of 1312px had not been confirmed. Telemetry retention of two years kept raw records longer than the usage comparison needs.
- Options: radius: keep mostly square corners, or use a small scale with larger values for surfaces. Fixed width: 1312px or wider. Retention: two years for all data, or a shorter period for raw records and no limit for aggregated counts.
- Decision: radius scale 0, 4px, 8px and full. Tables, data grids, edges touching the viewport and inner joins of a control stay square; controls use 4px; cards, panels, dialogs, popovers, menus and tooltips use 8px; tags, badges, avatars and toggles use full. The 2px value is removed. This departs from the earlier square corners by the owner's decision. The fixed-width limit stays at 1312px, and data-heavy pages keep the full width layout. Raw telemetry records are kept for 13 months; aggregated counts without repository or commit identifiers are kept without a time limit.
- Principle applied ([DS-002]): P4 User first.
- Documents changed: [FND-004] 1.6.0, [ENG-002] 1.3.0.

### DEC-013 Token source and build
- Date: 2026-12-15
- Status: accepted; the design kit variables output is removed by [DEC-021]
- Owner: DTrust
- Consulted: none
- Context: The token architecture ([FND-001]) and the design-to-code workflow ([ENG-001]) described a DTCG token source and a build, but neither existed. Values were written only in the foundation documents, so code and documents could drift apart without notice.
- Options: write the outputs by hand; build with a custom script only; build with Style Dictionary, which reads DTCG JSON and resolves references.
- Decision: keep the token source in `tokens/` of this repository and build it with Style Dictionary 5.8.0 into `packages/tokens/dist/` (CSS, Sass, JavaScript with TypeScript declarations, design kit variables). The palette, theme and type values are entered once; from then on `tokens/` is the source of truth. Each token file pins its foundation document, and a token check in CI compares the documented values with the source. The check found that the fluid type values in [FND-005] were the values at large breakpoints; [FND-005] now gives the `sm` values. `shadow-01` and `shadow-02` receive values for the first time. Two Gray 90 contrast pairings that failed with the first values were recorded as exceptions until [DEC-014] fixed them.
- Principle applied ([DS-002]): P5 Consistency, P6 Traceability.
- Documents changed: [FND-001] 1.2.0, [FND-002] 1.3.0, [FND-003] 1.2.0, [FND-004] 1.7.0, [FND-005] 1.4.0, [ENG-001] 1.2.0, [ENG-002] 1.4.0, [QA-001] 1.4.0, [QA-002] 1.5.0, [DOC-003] 1.1.0.

### DEC-014 Gray 90 contrast fixes
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: The token check ([DEC-013]) found two pairings in the Gray 90 theme below WCAG 2.2 AA with the first values: `link-primary` on `layer-02` at 3.32:1 (text needs 4.5:1) and `border-strong-03` on `layer-03` at 2.94:1 (borders need 3:1).
- Options: keep the values and record exceptions; change the values so that both pairings pass.
- Decision: change the values in this theme. `link-primary` moves from blue-40 to blue-30 (4.59:1), `link-primary-hover` from blue-30 to blue-20 so the hover state stays lighter than the link, and `border-strong-03` from gray-30 to gray-20 (3.81:1). The exceptions are removed. Other themes keep their values.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [FND-002] 1.4.0, [FND-003] 1.3.0.

### DEC-015 Component inventory and specifications
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: Tokens existed as code ([DEC-013]), but no document listed the core components or specified them. [CON-002] required a component status table and [CON-003] a design specification for each component, and neither existed.
- Options: specify components on the documentation site only, outside the traceability rules; specify each component as a document in this repository, with token names checked against the token source.
- Decision: add the `CMP` documents. [CMP-001] is the inventory and the component status table; [CMP-002] to [CMP-026] specify 25 core components with the same sections. All components start at Draft, because no design kit component or code exists yet. Button, notification, tag and content switcher receive component tokens in `tokens/components/`, each file pinned to its specification. The token check now fails when a specification names a token that does not exist, when a component token is missing from its specification, or when a control size in a specification differs from its token. Seventeen contrast pairings for the component tokens are added to the pairing list, and all pass in every theme.
- Principle applied ([DS-002]): P5 Consistency, P6 Traceability.
- Documents changed: [CMP-001] to [CMP-026] 1.0.0, [DOC-001] 1.3.0, [DS-001] 1.5.0, [CON-002] 1.2.0, [CON-003] 1.6.0, [FND-001] 1.3.0, [ENG-001] 1.3.0, [QA-002] 1.6.0.

### DEC-016 Component pilot and its findings
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: The component specifications ([DEC-015]) existed only on paper. A pilot built one real screen, the Contracts overview ([PAT-001] dashboard landing), with React components that follow the specifications, to find rules that do not work before the system grows.
- Options: build all 26 components before any screen; build only the components one screen needs and fix the rules that screen exposes.
- Decision: build the components the screen needs in `@balxor/react`, `@balxor/styles` and `@balxor/icons`, with behavior, keyboard and axe-core tests and a style test that rejects raw values. The pilot found these defects, now fixed:
  1. [CMP-011] paired the selected segment with `text-inverse`, which gives white text on the white selected background. The selected label now uses `text-primary`.
  2. [CMP-014] colored the header with inverse tokens, which turn light in the Gray 90 and Gray 100 themes. The header is now a Gray 100 theme zone ([FND-003]) with ordinary tokens.
  3. [CMP-018] allowed tags to show status, which [QA-003] [DQ-23] forbids, and named a yellow tag that does not exist. Status now uses a new component, the status indicator ([CMP-027]). The 18px tag size is dropped because no token gives that height.
  4. [FND-004] had no tokens for the side navigation and overlay widths. `width-side-nav` and `width-overlay-sm`, `-md` and `-lg` are added, and the token check compares them with [FND-004].
  5. CSS custom properties cannot be used in media queries. [FND-004] now states that a media query repeats a breakpoint token value, and the style test checks it.
  6. No document said how the IBM Plex fonts reach a product, and [ENG-002] allowed `@balxor/styles` no dependency other than the tokens. `@balxor/styles` now delivers the font files, and [ENG-002] allows the font packages.
  7. [CMP-001] let a component reach Preview when kit and code pass [CON-003], which contradicts the Preview gate in [CON-002]. [CMP-001] now follows [CON-002].
  8. [CMP-017] placed `aria-sort` on the sort button; it belongs on the column header. [CMP-019] had no rule for a key figure that cannot be shown.
- All components stay at Draft: the pilot gives measurable results, but stakeholder teams and a business value are not yet named ([CON-002]).
- Principle applied ([DS-002]): P2 Inclusive, P5 Consistency, P6 Traceability.
- Documents changed: [CMP-001] 2.0.0, [CMP-011] 2.0.0, [CMP-014] 2.0.0, [CMP-018] 2.0.0, [CMP-027] 1.0.0, other built component specifications 1.1.0, [FND-004] 1.8.0, [FND-005] 1.5.0, [ENG-002] 1.5.0, [QA-002] 1.7.0.

### DEC-017 Pilot components become Preview candidates
- Date: 2026-12-15
- Status: accepted
- Owner: DTrust
- Consulted: none
- Context: The pilot ([DEC-016]) gave measurable results for 15 components. [CON-002] also requires named stakeholder teams and a stated business value before a Draft becomes a Preview candidate.
- Options: keep the components at Draft; name the teams and the business value and move the tested components to Preview candidate.
- Decision: the 15 components with React code ([CMP-002], [CMP-003], [CMP-004], [CMP-005], [CMP-009], [CMP-011], [CMP-014], [CMP-015], [CMP-016], [CMP-017], [CMP-018], [CMP-019], [CMP-025], [CMP-026], [CMP-027]) become Preview candidates. The stakeholder teams are DTrust Research and Development and DevOps. The business value: shared components cut the time it takes to build a new screen, and keep every DTrust product consistent and meeting the accessibility standard without each product redoing that work. The other components stay at Draft. Moving to Preview needs the [CON-002] exit gate.
- Principle applied ([DS-002]): P6 Traceability.
- Documents changed: [CMP-001] and the 15 component specifications, minor versions.

### DEC-018 Pilot components move to Preview
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: DTrust Research and Development, DevOps
- Context: The 15 Preview candidates of [DEC-017] were proposed for the [CON-002] exit gate into Preview.
- Options: keep them as Preview candidates until more evidence exists; accept them into Preview.
- Decision: the Design System Lead, Betha Morrison, accepts the 15 components into Preview. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: DTrust Research and Development will use the components in the Operational Platform, and DevOps in the Operational Dashboard.
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: DTrust products use React, Angular and Tailwind CSS. The React package exists and passes its tests. The Angular package and a Tailwind theme from the tokens are recorded gaps to close before Stable.
  - Accessibility: the automated tests pass, and the pilot page was tested by hand with a keyboard and a screen reader, with no issues found.
  - Business impact: as stated in [DEC-017].
- The React components are exported with the `preview_` prefix ([REL-001]). [CON-002] asked for three to eight named stakeholder teams during Delivery; [DEC-019] changes that rule.
- Principle applied ([DS-002]): P2 Inclusive, P6 Traceability.
- Documents changed: [CMP-001] and the 15 component specifications, minor versions.

### DEC-019 Two stakeholder teams, an Angular package and a Tailwind theme
- Date: 2026-12-15
- Status: accepted; the Angular package and the SVG descriptors are removed by [DEC-023]
- Owner: Design System Lead
- Consulted: DTrust Research and Development, DevOps
- Context: [CON-002] asked for three to eight stakeholder teams during Delivery, but DTrust has two product teams and will not add more. The feasibility assessment in [DEC-018] found that DTrust products use React, Angular and Tailwind CSS, while only the React package existed.
- Options: keep the rule of three teams and leave every asset short of it; set the minimum to two and name both teams on every asset. For Tailwind: let products write their own Tailwind configuration; ship one theme generated from the tokens.
- Decision:
  1. [CON-002] requires at least two stakeholder teams. Both DTrust teams take part in every Preview asset.
  2. `@balxor/angular` implements the 15 Preview components as Angular standalone components, with tests that repeat the React tests. It follows the Angular conventions recorded in [ENG-002]. The Angular forms interface is a known gap ([CMP-001]).
  3. `@balxor/tokens` ships a Tailwind CSS v4 theme generated from the tokens. It replaces the Tailwind defaults, so utilities exist only for tokens ([ENG-002]).
  4. `@balxor/icons` adds SVG descriptors for packages other than React.
- Principle applied ([DS-002]): P5 Consistency, P6 Traceability.
- Documents changed: [CON-002], [ENG-002], [CMP-001] and the 15 component specifications, minor versions.

### DEC-020 Frameworks limited to React and Angular
- Date: 2026-12-15
- Status: accepted; replaced by [DEC-023]
- Owner: Design System Lead
- Consulted: DTrust Research and Development, DevOps
- Context: [DEC-005] committed DTrust to React, Web Components, Angular and Vue packages. The feasibility assessment in [DEC-018] found that DTrust products use React, Angular and Tailwind CSS. No product uses Vue or Web Components, and [CON-003] framework parity would require every component in all four packages before it can become Stable.
- Options: keep the four packages; support only the frameworks the products use.
- Decision: DTrust ships component packages for React and Angular, and a Tailwind CSS theme ([DEC-019]). The Web Components and Vue packages are removed from [ENG-002]. A new framework package needs a new decision record. The supporting library part of [DEC-005] is unchanged.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [ENG-002], [ENG-001], [QA-002], [CMP-001], minor versions.

### DEC-021 No design tool library
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: The documentation required a design kit in a design tool as the source of truth for component design, with variables imported from the token build, a design-to-code mapping file per component and a kit release with every code release. DTrust does not work in a design tool, and no design kit was ever started.
- Options: build and maintain a design kit; design in the specification and in code.
- Decision: DTrust has no design tool library. The component specification in `docs/10-components/` is the source of truth for design, and the design lead (core) reviews the built component in Storybook against it. The token build no longer writes a design kit variables file, and the mapping file, kit publishing and kit checklist items are removed.
- Principle applied ([DS-002]): P6 Traceability.
- Documents changed: [DS-001], [DS-002], [GOV-001], [GOV-003], [CON-001], [CON-002], [CON-003], [CON-004], [FND-001], [FND-003], [ENG-001], [ENG-002], [REL-001], [REL-002], [REL-004], [GLO-001], [CMP-001] and the component specifications.

### DEC-022 One Storybook, for the React reference
- Date: 2026-12-15
- Status: accepted; the part on the Angular package is replaced by [DEC-023]
- Owner: DTrust
- Consulted: none
- Context: [DEC-021] made Storybook the place of design review. [ENG-001] asked for a Storybook per framework package. Storybook for Angular needs the Angular CLI build toolchain and a TypeScript version older than the one the repository uses.
- Options: one Storybook per framework package; one Storybook for the React reference, with Angular parity proven by shared styles and repeated tests.
- Decision: DTrust has one Storybook, for `@balxor/react`, with a default and a playground story for each component, a theme switch and the accessibility panel. The Angular package renders the same markup and classes and repeats the React tests. Visual regression runs on the React Storybook.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [ENG-001], [QA-002], [CMP-001], minor versions.

### DEC-023 React only
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: [DEC-019] and [DEC-020] added an Angular package next to the React package. Two implementations of each component make it less clear which one is the DTrust component, and every change must be made and tested twice.
- Options: keep React and Angular; build components in React only.
- Decision: DTrust builds its components in React only. `@balxor/angular` and the SVG icon export that served it are removed. The Tailwind CSS theme stays, because it is a token output, not a component package. The framework parity item is removed from [CON-003]. This replaces the framework part of [DEC-019] and [DEC-020].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [DS-001], [CON-003], [QA-002], [ENG-001], [ENG-002], [CMP-001] and the component specifications.

### DEC-024 Tags use the small radius
- Date: 2026-12-15
- Status: accepted; replaced by [DEC-041]
- Owner: Design System Lead
- Consulted: none
- Context: Fully rounded tags read as too soft next to the 4px controls in the Storybook review.
- Options: keep `radius-full`; use `radius-sm`, the radius of controls.
- Decision: tags and their close button use `radius-sm` (4px). `radius-full` stays for avatars, toggles, radio buttons and status dots.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-004], [CMP-018], minor versions.

### DEC-025 Square notifications
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Notifications had `radius-md`, so the status border on the left curved at the top and bottom in the Storybook review. The other surfaces of the notification already had square corners.
- Options: keep `radius-md`; use `radius-none`.
- Decision: notifications use `radius-none`, and the status border stays straight.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-004], [CMP-015], minor versions.

### DEC-026 Ghost action button in inline notifications
- Date: 2026-12-15
- Status: accepted; replaced by [DEC-027]
- Owner: Design System Lead
- Consulted: none
- Context: The action button of an inline notification used the inverse tertiary tokens, which are meant for dark, high contrast notifications. On the light status backgrounds its white border was not visible and its gray fill did not match the status color. The contrast check covered the label but not the button shape.
- Options: keep the inverse tertiary button; use a ghost button.
- Decision: the inline action button is a ghost button with its label in `link-primary` and `notification-action-hover` on hover. The unused inverse tertiary tokens are removed. Five contrast pairings are added: `link-primary` on each notification background and on `notification-action-hover`, at 4.5:1 in every theme.
- Principle applied ([DS-002]): P2 Inclusive, P5 Consistency.
- Documents changed: [CMP-015], minor version.

### DEC-027 Notification action hover follows the status color
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: The design lead kept the bordered action button and rejected the ghost button of [DEC-026]. The problem was the hover and press fill: in light themes it was gray, which clashed with the red, yellow, green and blue status backgrounds.
- Options: keep the gray fill; fill with a darker tint of the status color.
- Decision: the bordered action button returns. In the white and g10 themes, its hover fill is step 20 and its press fill is step 30 of the status color, through eight component tokens, one hover and one active per status. The dark themes keep their blue fill, because their notification backgrounds are gray. The `link-primary` pairings from [DEC-026] are replaced by eight pairings of the button label on each hover and press fill, at 4.5:1 in every theme.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-015], minor version.

### DEC-028 Design review of the 15 Preview components passed
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: The [CON-003] design review asks the design lead to check each built component in Storybook against its specification. The review found three problems, fixed in [DEC-024] (tag radius), [DEC-025] (square notifications) and [DEC-027] (notification action hover).
- Options: accept the 15 components; hold them for more changes.
- Decision: the design lead checked every playground story and accepted all 15 components. The design review item of [CON-003] is complete for [CMP-002], [CMP-003], [CMP-004], [CMP-005], [CMP-009], [CMP-011], [CMP-014], [CMP-015], [CMP-016], [CMP-017], [CMP-018], [CMP-019], [CMP-025], [CMP-026] and [CMP-027]. They stay in Preview until visual regression tests, manual screen reader tests and three months in Preview are complete.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], minor version.

### DEC-029 Visual regression tests with Playwright in a container
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: [QA-002] named a hosted visual snapshot service for VRT, and none is in place. The 15 Preview components need VRT before they can become Stable.
- Options: a hosted snapshot service; Playwright screenshots stored in the repository and compared in CI.
- Decision: VRT uses Playwright screenshots of every Storybook story, in the White and Gray 100 themes at 1280px and in the White theme at 375px, the small breakpoint. Baselines are kept in `tests/vrt/__screenshots__` and are taken in the pinned Playwright Linux container, which CI also uses. A difference of one pixel fails the test. The first run found that the data table made the page scroll sideways at 375px; the table now scrolls inside its own container ([CMP-017]).
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [QA-002], [CMP-001], [CMP-017], minor versions.

### DEC-030 Manual screen reader test of the 15 Preview components signed off
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: [QA-001] and [CON-003] require a manual screen reader test before a component becomes Stable. DTrust has two stakeholder teams and no separate accessibility specialist, so the Design System Lead signs off this item.
- Options: sign off the test; hold the components until a specialist is appointed.
- Decision: Betha Morrison, Design System Lead, tested the 15 Preview components with a screen reader and signed off the result as passed. The manual screen reader item of [CON-003] is complete for [CMP-002], [CMP-003], [CMP-004], [CMP-005], [CMP-009], [CMP-011], [CMP-014], [CMP-015], [CMP-016], [CMP-017], [CMP-018], [CMP-019], [CMP-025], [CMP-026] and [CMP-027]. With [DEC-028] and [DEC-029], the only remaining condition for Stable is three months in Preview, so the components can be promoted from 2027-03-15 at the earliest.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-001], minor version.

### DEC-031 Icons foundation, and no pictograms
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: A review of the foundations found two that DTrust did not cover: icons and pictograms. `@balxor/icons` existed without usage rules.
- Options: for icons, adopt established icon guidelines or write rules from scratch; for pictograms, adopt a pictogram set or leave it out.
- Decision: [FND-007] sets rules for icon sizes, color and alignment. Some guidelines ask for 4.5:1 contrast for icons. DTrust keeps 3:1 for standalone icons, the WCAG 2.2 rule for non-text content already used by the pairings in [FND-002] and [QA-001], and an icon next to text takes the color of the text. DTrust does not use pictograms, because its products are internal work tools; empty states use text, a 32px icon or an illustration under [QA-003] [DQ-17]. A product that needs pictograms asks the core team.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-007] (new), [DS-001], [ENG-002], [PAT-004], minor versions.

### DEC-032 Lucide icons
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: The design lead chose Lucide (lucide.dev) as the icon reference, adapted to the DTrust principles. Phosphor was compared: it has filled and six weight variants, while Lucide has one line style, more technical icons for the DevOps dashboard, wide use in React and Tailwind CSS projects, and the ISC license.
- Options: keep the first icon set; Lucide; Phosphor.
- Decision: `@balxor/icons` exports Lucide icons through `lucide-react`, with 16px as the default size and a fixed 1.5px line at every size, so small icons stay sharp. The export names follow Lucide, for example `Plus`, `X`, `CircleCheck`, `CircleX`, `Info` and `TriangleAlert`. Status icons become line icons. The warning triangle is filled with `support-warning` and drawn with the new token `icon-on-warning`, because a yellow line does not reach 3:1 on light backgrounds. Seven contrast pairings are added: `icon-on-warning` on `support-warning`, and the error, success and info support colors on their notification backgrounds and on `layer-01`. The size, color, alignment and accessibility rules of [DEC-031] stay.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-007] (major version), [FND-002], [ENG-002], [CMP-015], [CMP-027].

### DEC-033 Data visualization foundation and chart tokens
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: A review found that DTrust had color rules for charts but no guidance on chart types, anatomy, axes, legends, dashboards or chart accessibility, no tokens for sequential, diverging and alert palettes, and no chart library. The DevOps Operational Dashboard depends on charts.
- Options: for the library, a chart library with its own themes, or a general React chart library styled with DTrust tokens.
- Decision: [FND-008] sets the data visualization guidance. The token groups `data-viz-sequential-01` to `10` (blue), `data-viz-diverging-01` to `16` (purple to teal) and `data-viz-alert-01` to `04` are added to every theme; the sequential order is reversed in the dark themes so that `01` is always the smallest value. 28 contrast pairings check each categorical color on `background` and `layer-01` at 3:1. Four Gray 90 colors on `layer-01` reach 2.3:1 and are listed as exceptions in `tokens/color/pairings.json` and in the [QA-001] exception register, with direct labels, tooltips and a data table view as the workaround. Every chart offers its data as a table. Products use a third-party chart library that supports the four themes, with its telemetry turned off, until a DTrust chart component follows.
- Principle applied ([DS-002]): P2 Inclusive, P5 Consistency.
- Documents changed: [FND-008] (new), [FND-002], [QA-001], [DS-001], [ENG-002], [PAT-001], minor versions.

### DEC-034 Forms and filtering patterns, and eight Draft components
- Date: 2026-12-15
- Status: accepted; the slider was added by [DEC-057]
- Owner: Design System Lead
- Consulted: none
- Context: A review found that DTrust covered forms only for saving ([PAT-002]) and had no filtering pattern, and that eleven common enterprise components had no specification. The Operational Platform needs forms and data entry; the Operational Dashboard needs code, detail lists and hierarchies.
- Options: specify all eleven components; specify the eight the two products are likely to need and record the other three as not needed yet.
- Decision: add [PAT-006] Forms and [PAT-007] Filtering. Eight components get Draft specifications: date picker ([CMP-028]), number input ([CMP-029]), form ([CMP-030]), file uploader ([CMP-031]), progress indicator ([CMP-032]), code snippet ([CMP-033]), structured list ([CMP-034]) and tree view ([CMP-035]). Slider, list and contained list are not specified until a product needs them. Code for the new components follows the [CON-002] lifecycle.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [PAT-006], [PAT-007], [CMP-028] to [CMP-035] (new), [CMP-001], [DS-001].

### DEC-035 Dialogs, notifications, disabled and read-only states, and overflow content
- Date: 2026-12-15
- Status: accepted; the part on the banner and the notification panel is replaced by [DEC-039]
- Owner: Design System Lead
- Consulted: none
- Context: The rules for these four topics were spread over component specifications, or missing. Code for the Draft input components needs them first, because disabled and read-only states apply to every input and the dialog rules decide where forms appear.
- Options: keep the rules inside each component specification; write one pattern document per topic.
- Decision: [PAT-008] Dialogs, [PAT-009] Notifications, [PAT-010] Disabled and read-only states and [PAT-011] Overflow content are added. Two rules differ from common practice: disabled controls use the disabled color tokens instead of an opacity change, so they look the same in every theme; the banner and the notification panel are not provided, and product-wide messages use a page-level inline notification. Login, text toolbar, fluid styles and disclosures are not adopted until a product needs them.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [PAT-008] to [PAT-011] (new), [CMP-001], [CMP-015], [CMP-020], [CMP-021], [CMP-022], [CON-003], [DS-001].

### DEC-036 Checkbox, radio button and toggle get code as Preview candidates
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: The basic form controls had specifications but no code. Every form in the Operational Platform needs them, and [PAT-010] now sets their disabled and read-only behavior.
- Options: put the code in a separate Labs package; export it from a `labs` entry point of `@balxor/react` until the exit gate into Preview.
- Decision: Checkbox ([CMP-006]), Radio button ([CMP-007]) and Toggle ([CMP-008]) are built in `@balxor/react` and exported from `@balxor/react/labs`, with stories under Labs in Storybook, keyboard and accessibility tests and visual regression baselines. They become Preview candidates with the stakeholder teams and business value of [DEC-017]. Moving to Preview needs the design review and the screen reader test of the [CON-002] exit gate. [CON-004] records the `labs` entry point as the place for core components in Discovery. Pairings for the toggle track on the background and on layer 01 are added to the token check.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-006], [CMP-007], [CMP-008], [CON-004].

### DEC-037 Four severity levels, security sample data and a Security overview pilot
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: The stories and the only pilot page used contract examples from the first pilot, while DTrust products work mainly on security and operations. Security products rank alerts by severity, and DTrust had no severity scale.
- Options: four levels (Critical, High, Medium, Low); five levels with an informational level.
- Decision: four levels. The status indicator ([CMP-027]) gets a severity variant in which each level has its own shape and color: Critical, a red outlined octagon; High, an orange triangle; Medium, a yellow diamond; Low, a blue outlined circle with a down arrow. All stories use fictional security data marked as samples ([QA-003] [DQ-01]). A Security overview pilot page joins the Contracts overview pilot and is the default page of `apps/pilot`. It uses no new component apart from the severity variant; a chart component is still missing ([FND-008]). The scale can be revised when a product team brings its own.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-027], [FND-007].

### DEC-038 DTrust chart component, and code for number input, date picker and form
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: The Security overview pilot ([DEC-037]) showed that DTrust could not draw a trend. [FND-008] sent products to a third-party chart library, which brings its own theme styles and needs per-chart settings to follow DTrust tokens. Forms in the pilots also needed number input, date picker and form code.
- Options: wrap the chart library; draw line and bar charts in SVG with DTrust tokens and keep the library for other chart types.
- Decision: a DTrust chart component ([CMP-036]) draws line and bar charts in SVG with the data visualization tokens, keyboard navigation, a text summary and a table view. Other chart types are added to the component when a product needs them. Number input ([CMP-029]), date picker ([CMP-028]) and form ([CMP-030]) get React code. All four are Preview candidates in `@balxor/react/labs`, with the stakeholder teams and business value of [DEC-017]. The first date picker accepts typed dates in the ISO format YYYY-MM-DD; locale formats follow when a product needs them. Disabled and read-only text fields get the [PAT-010] styles.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-036] (new), [CMP-001], [CMP-028], [CMP-029], [CMP-030], [ENG-002], [FND-007], [FND-008].

### DEC-039 Banner and notification panel are provided
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: [DEC-035] left out the banner and the notification panel and put product-wide messages in a page-level inline notification. A security product needs both: maintenance and outages of the alert pipeline concern every page, and analysts need to find alerts assigned to them after the toast has closed or while they work on another page.
- Options: keep [DEC-035]; add the banner and the notification panel.
- Decision: the banner becomes a variant of [CMP-015] Notification, and the notification panel becomes [CMP-037] in the UI shell header. Both are Preview candidates in `@balxor/react/labs`. [PAT-009] sets when to use each. The unread count badge uses `text-inverse` on `support-error`, a new pairing tested in every theme. This replaces the part of [DEC-035] on these two components; the rest of [DEC-035] stays.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-037] (new), [CMP-001], [CMP-014], [CMP-015], [FND-007], [PAT-009].

### DEC-040 One corner radius for controls and surfaces
- Date: 2026-12-15
- Status: accepted; the 4px value is replaced by [DEC-041]
- Owner: Design System Lead
- Consulted: none
- Context: [DEC-012] gave controls a 4px radius, surfaces 8px and tables none. On the Security overview pilot a square table next to rounded tiles looked inconsistent, and the 8px surfaces looked too round for the product. Three options with one radius for everything were compared side by side: 2px, 4px and 6px.
- Options: keep [DEC-012]; one radius of 2px; one radius of 4px; one radius of 6px.
- Decision: one radius of 4px, `radius-sm`, for every control and surface, including data tables on their outer container. `radius-md` is deprecated and takes the same value until the next major version. Square corners stay where [FND-004] lists them, and the inline notification keeps a straight status border. Round shapes such as toggles, radio buttons, status dots and badges keep `radius-full`. This replaces the radius part of [DEC-012].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-004], [CMP-005], [CMP-017], [CMP-019], [CMP-020], [CMP-021], [CMP-022], [CMP-023], [CMP-025], [CMP-028].

### DEC-041 Square corners for all controls and surfaces
- Date: 2026-12-15
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: After [DEC-040] set one 4px radius, the 4px corners were reviewed on the Security overview pilot. Square corners gave a more uniform result and match the default of the DTrust foundations.
- Options: keep 4px; square corners everywhere, round shapes included; square corners everywhere, with round shapes kept.
- Decision: every control and surface uses `radius-none`. `radius-sm` and `radius-md` are deprecated and take the value 0 until the next major version. Radio buttons, toggles, status dots and count badges keep `radius-full`, because a square radio button looks like a checkbox and a square toggle looks like a button. This replaces the 4px value of [DEC-040].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-004], [CMP-002], [CMP-004], [CMP-005], [CMP-006], [CMP-009], [CMP-011], [CMP-017], [CMP-018], [CMP-019], [CMP-020], [CMP-021], [CMP-022], [CMP-023], [CMP-025], [CMP-026], [CMP-028], [CMP-029], [CMP-031], [CMP-033], [CMP-036].

### DEC-042 Nine Labs components move to Preview
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: DTrust Research and Development, DevOps
- Context: Checkbox ([CMP-006]), Radio button ([CMP-007]), Toggle ([CMP-008]), Date picker ([CMP-028]), Number input ([CMP-029]), Form ([CMP-030]), Chart ([CMP-036]), the banner variant of Notification ([CMP-015]) and the Notification panel ([CMP-037]) were Preview candidates in `@balxor/react/labs` ([DEC-036], [DEC-038], [DEC-039]) and were proposed for the [CON-002] exit gate into Preview.
- Options: keep them in Labs until more evidence exists; accept them into Preview.
- Decision: the Design System Lead, Betha Morrison, accepts the nine components into Preview. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests and are used in the Security overview pilot ([DEC-037]). Components are built in React only ([DEC-023]), and the Tailwind theme is generated from the tokens, so no framework gap remains.
  - Accessibility: the automated tests pass. The Design System Lead reviewed the design in Storybook and tested each component by hand with a keyboard and the NVDA screen reader, with no issues found.
  - Business impact: as stated in [DEC-017].
- The components move from `@balxor/react/labs` to `@balxor/react` with the `preview_` prefix ([REL-001]), and their stories move from Labs to Preview in Storybook. Labs has no components at present.
- Principle applied ([DS-002]): P2 Inclusive, P6 Traceability.
- Documents changed: [CMP-001], [CMP-006], [CMP-007], [CMP-008], [CMP-015], [CMP-028], [CMP-029], [CMP-030], [CMP-036] and [CMP-037], minor versions.

### DEC-043 Code for overlay and navigation components
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Modal ([CMP-020]), Side panel ([CMP-021]), Popover, tooltip and toggletip ([CMP-022]), Menu ([CMP-023]), Tabs ([CMP-010]), Breadcrumb ([CMP-012]) and Pagination ([CMP-013]) had complete specifications and no code. The Security overview pilot ([DEC-037]) needed them to confirm an action on a host, show the details of an alert, act on a table row and page through alerts.
- Options: build them one at a time as products ask; build the seven together because they share focus handling and floating layers.
- Decision: the seven components get React code and are Preview candidates in `@balxor/react/labs`, with the stakeholder teams and business value of [DEC-017]. Modal and Side panel share one dialog behavior: focus moves in on open, stays inside while open and returns to the opener on close, and Escape closes. The push variant of Side panel is a named complementary region that the product places in its layout. The menu ships as an overflow menu and a menu button; the context menu variant is not built until a product needs it. Breadcrumb collapses middle levels into an overflow menu above four levels. The icon `EllipsisVertical` is added for the overflow menu ([FND-007]). The pilot uses all seven: a row menu, a danger modal to contain a host, a side panel with tabs for alert details, pagination under the alert table, a tooltip on Export alerts and a breadcrumb above the title.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-010], [CMP-012], [CMP-013], [CMP-020], [CMP-021], [CMP-022], [CMP-023], [FND-007].

### DEC-044 Seven overlay and navigation components move to Preview
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: DTrust Research and Development, DevOps
- Context: Modal ([CMP-020]), Side panel ([CMP-021]), Popover, tooltip and toggletip ([CMP-022]), Menu ([CMP-023]), Tabs ([CMP-010]), Breadcrumb ([CMP-012]) and Pagination ([CMP-013]) were Preview candidates in `@balxor/react/labs` ([DEC-043]) and were proposed for the [CON-002] exit gate into Preview.
- Options: keep them in Labs until more evidence exists; accept them into Preview.
- Decision: the Design System Lead, Betha Morrison, accepts the seven components into Preview. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests and are used in the Security overview pilot ([DEC-037]). Components are built in React only ([DEC-023]).
  - Accessibility: the automated tests, including keyboard and focus tests, pass. The Design System Lead reviewed the design in Storybook and tested each component by hand with a keyboard and the NVDA screen reader, with no issues found.
  - Business impact: as stated in [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-010], [CMP-012], [CMP-013], [CMP-020], [CMP-021], [CMP-022], [CMP-023].

### DEC-045 Code for the remaining supporting components
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Accordion ([CMP-024]), File uploader ([CMP-031]), Progress indicator ([CMP-032]), Code snippet ([CMP-033]), Structured list ([CMP-034]) and Tree view ([CMP-035]) had complete specifications and no code. They were the last components in the [CMP-001] inventory without code.
- Options: build them as products ask; build the six together and test them in the pilot.
- Decision: the six components get React code and are Preview candidates in `@balxor/react/labs`, with the stakeholder teams and business value of [DEC-017]. Structured list ships as two components: `PropertyList` for the key and value variant, built on a description list, and `StructuredList` for the multi column and selectable variants, built on a table with native radio buttons. File uploader checks type and size in the browser and hands the product the accepted and rejected files; the product uploads the files and reports the status of each. The icons `Circle`, `CircleDot`, `Copy` and `Upload` are added ([FND-007]). The pilot uses all six: a multistep Create incident form with a progress indicator, an evidence uploader and a review step ([PAT-006]), alert properties, a containment command and the raw event in the alert side panel, and a tree of monitored assets that filters the alert table.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-024], [CMP-031], [CMP-032], [CMP-033], [CMP-034], [CMP-035], [FND-007].

### DEC-046 Six supporting components move to Preview
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: DTrust Research and Development, DevOps
- Context: Accordion ([CMP-024]), File uploader ([CMP-031]), Progress indicator ([CMP-032]), Code snippet ([CMP-033]), Structured list ([CMP-034]) and Tree view ([CMP-035]) were Preview candidates in `@balxor/react/labs` ([DEC-045]) and were proposed for the [CON-002] exit gate into Preview.
- Options: keep them in Labs until more evidence exists; accept them into Preview.
- Decision: the Design System Lead, Betha Morrison, accepts the six components into Preview. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests and are used in the Security overview pilot ([DEC-037]). Components are built in React only ([DEC-023]).
  - Accessibility: the automated tests, including keyboard and focus tests, pass. The Design System Lead reviewed the design in Storybook and tested each component by hand with a keyboard and the NVDA screen reader, with no issues found.
  - Business impact: as stated in [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-024], [CMP-031], [CMP-032], [CMP-033], [CMP-034], [CMP-035].

### DEC-047 Time range picker for monitoring pages
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: DTrust products will include security monitoring, network performance monitoring, application performance monitoring and analytics dashboards. Every page of these products shows data over a period that the user sets, often with live updates. DTrust had a date picker for form fields ([CMP-028]) and a content switcher with three fixed periods in the pilot, and no way to set a custom period, a time zone or automatic refresh.
- Options: extend the date picker with times; add a separate time range picker built for page data.
- Decision: a time range picker ([CMP-038]) sets the period of a monitoring page, with quick relative ranges, a custom absolute range typed as YYYY-MM-DD HH:mm, and a time zone. An auto refresh control next to it reloads the data now or at an interval. The date picker stays for form fields. The component is a Preview candidate in `@balxor/react/labs`. The icons `Clock` and `RefreshCw` are added ([FND-007]). It is the first of the monitoring components that the Design System Lead asked for on 2026-12-16; the others follow in this order: more chart types, dashboard grid, combobox and multiselect, query editor, log viewer, trace waterfall and service map, network topology, uptime bar, advanced data table, and toast, text area, slider and user menu.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-038] (new), [CMP-001], [FND-007].

### DEC-048 More chart types and chart features for monitoring
- Date: 2026-12-16
- Status: accepted; scatter and box plots were added by [DEC-068]
- Owner: Design System Lead
- Consulted: none
- Context: The chart component ([CMP-036]) drew line and bar charts only. Monitoring pages need traffic as stacked areas, response times against an SLO, deploys marked on the time axis, response time distributions, trends inside table rows, usage against a limit, shares of a total, and activity by hour and day. [FND-008] already named most of these chart types and sent them to a third-party chart library.
- Options: build them with the chart library; extend the DTrust chart and add small components drawn with the same tokens.
- Decision: the chart component ([CMP-036]) adds step, area, stacked area, stacked bar and histogram types, labeled thresholds, event markers, a shared active point across charts and zoom by selection. Four new components are Preview candidates in `@balxor/react/labs`: sparkline ([CMP-039]), meter ([CMP-040]), donut chart ([CMP-041]) and heatmap ([CMP-042]). [FND-008] adds the heatmap to its chart types. Scatter and box plots are added when a product needs them. The new chart types are additive, so the Preview API of [CMP-036] keeps working ([REL-001]).
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-036], [CMP-039] (new), [CMP-040] (new), [CMP-041] (new), [CMP-042] (new), [CMP-001], [FND-008].

### DEC-049 Dashboard grid and widget
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Monitoring and analytics dashboards place many charts and figures on one page. Tiles ([CMP-019]) gave no layout, no way for users to arrange the page, and no shared states for live data such as loading, errors and data that is out of date.
- Options: a layout library with free placement on a canvas; a responsive grid of 12 columns with an ordered list of widgets.
- Decision: the dashboard grid ([CMP-043]) is an ordered list on a grid of 12, 8 or 4 columns, following [FND-004] breakpoints. Users reorder widgets by drag, by keyboard on the move handle, or from a layout menu, and change the width in steps of 3, 4, 6, 8 and 12 columns. The widget ([CMP-044]) gives every panel a title, actions and the states of live data. Charts, donut charts and heatmaps gain `titleHidden` so a widget title is the only visible heading. Both components are Preview candidates in `@balxor/react/labs`. [FND-007] adds the `GripVertical` and `Maximize2` icons.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-043] (new), [CMP-044] (new), [CMP-036], [CMP-041], [CMP-042], [CMP-001], [FND-007], [FND-008].

### DEC-050 Combo box and multiselect
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: [CMP-005] specified the combo box and multiselect variants, but only the native select had code. Monitoring products choose from long lists of hosts, services, analysts and network zones, often by IP address, and filter by several values at once.
- Options: a third party select library; DTrust components that follow the WAI-ARIA combobox pattern and the [CMP-005] specification.
- Decision: `ComboBox` and `MultiSelect` follow the WAI-ARIA combobox pattern with `aria-activedescendant`, filter on the option label and its description, skip disabled options and announce changes. The multiselect keeps its list open while the user selects, shows the count with a clear button, and has an optional filter. Both are Preview candidates in `@balxor/react/labs` under [CMP-005]; the native select stays in Preview. The pilot uses them for the assignee and the affected hosts of a new incident.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-005].

### DEC-051 Query editor
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Security analysts and operators filter alerts, logs and traces with conditions that a search field and filter controls cannot express, such as several fields combined with AND, OR and NOT.
- Options: a code editor library with a query language mode; a DTrust text field with highlighting and suggestions for one small filter syntax.
- Decision: the query editor ([CMP-045]) is a multiline text field over a highlighted copy of the query, with suggestions for field names, operators, known values and recent queries. It supports field and value pairs, quoted values, free text, AND, OR, NOT and parentheses, and checks the syntax and field names; the product evaluates the query. The run button is secondary by default. It is a Preview candidate in `@balxor/react/labs`. The pilot uses it as a hunt query over the alert list.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-045] (new), [CMP-001].

### DEC-052 Log viewer
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Monitoring products show logs from services, hosts and devices. A query can return many thousands of entries, and live logs keep growing while the user reads them. The data table ([CMP-017]) draws every row and has no live mode.
- Options: a third party log or virtual list library; a DTrust log viewer that draws only the rows in view, with fixed row heights.
- Decision: the log viewer ([CMP-046]) draws only the rows in view, keeps one line per entry, and shows the full entry in a detail pane with filter actions and the raw entry. A live variant follows the newest entry, and counts new entries when the user scrolls up or pauses. It is a Preview candidate in `@balxor/react/labs`. The pilot shows the host logs of an alert in its details.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-046] (new), [CMP-001].

### DEC-053 Trace waterfall and service map
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Application performance monitoring needs two views that the system did not have: the spans of one distributed trace on a time axis, and the services of an application with the calls between them and their health.
- Options: a tracing or graph library with its own look; DTrust components drawn with the data visualization and status tokens, with keyboard and table alternatives.
- Decision: the trace waterfall ([CMP-047]) is a tree grid of spans with bars on a shared time axis. The service map ([CMP-048]) lays nodes out in layers from callers to callees, follows links with the arrow keys and offers a table view. Its drawing is shared with the network topology that comes next. Both are Preview candidates in `@balxor/react/labs`. A third pilot page, Service health, uses them, and [FND-007] adds the `Server`, `Database`, `Layers` and `Globe` icons.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-047] (new), [CMP-048] (new), [CMP-001], [FND-007].

### DEC-054 Network topology
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Network performance monitoring shows devices and links, the health of each device and how full each link is. The service map ([CMP-048]) draws directed calls between services, not network links.
- Options: a separate network drawing component; the service map drawing with links that have no direction, device kinds, tiers set by the product, and link status computed from utilization.
- Decision: the network topology ([CMP-049]) uses the service map drawing with links that have no direction. The product places devices in tiers. Link status comes from utilization, with warning from 70% and error from 90% unless the product sets other limits. It is a Preview candidate in `@balxor/react/labs`, used on the Service health pilot page. [FND-007] adds the `Cloud`, `BrickWall`, `Router`, `Network`, `Monitor` and `Wifi` icons.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-049] (new), [CMP-001], [FND-007].

### DEC-055 Uptime bar
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Monitoring and status pages show the availability of services, sites and devices over time, against a target such as an SLO. No component showed a history of status by period.
- Options: a bar chart of uptime per day; a row of equal segments, one per period, with the status of each.
- Decision: the uptime bar ([CMP-050]) shows one segment per period with five statuses, the uptime over the range with two decimals, and the target. Degraded and maintenance periods have stripes, and the bar reads each period by keyboard. It is a Preview candidate in `@balxor/react/labs`, used on the Service health pilot page.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-050] (new), [CMP-001].

### DEC-056 Data table variants in Labs
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: [CMP-017] specified selectable and expandable tables, but the React component only read and sorted. Monitoring screens list hundreds of hosts or alerts and need selection with batch actions, details in place, search, column choice, pagination and a header that stays visible.
- Options: add the features to the Preview `DataTable`; build them as a separate Labs component on the same markup and sorting, and merge it into `DataTable` when it is promoted.
- Decision: `DataTableAdvanced` in `@balxor/react/labs` adds selection with a batch action bar, expandable rows, search, column settings, pagination ([CMP-013]) and a sticky header. It shares the sorting of `DataTable`, so the Preview component does not change. The Service health pilot page lists its hosts with it. [FND-007] adds the `Columns3` icon.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-017], [FND-007].

### DEC-057 Toast, text area, slider and header user menu in Labs
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: none
- Context: Monitoring products confirm actions that run in the background, take notes in incidents and maintenance, set thresholds and show who is signed in. [CMP-015] specified toasts and [CMP-004] the text area, without React code. There was no slider and no user menu.
- Options: leave these to each product; build them in Labs on the existing notification, field and menu code.
- Decision: `ToastProvider` and `useToast` add the toast variant of [CMP-015], `TextArea` the text area variant of [CMP-004] with a character count, and `HeaderUserMenu` a user menu variant of [CMP-014] on the menu of [CMP-023]. The slider ([CMP-051]) is new: a native range input with a number field. All are Preview candidates in `@balxor/react/labs`, used on the Service health pilot page.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-051] (new), [CMP-001], [CMP-004], [CMP-014], [CMP-015].

### DEC-058 Lay out graphs with elkjs
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha (asked for the change and for a way to roll it back)
- Context: [ENG-002] approves elkjs for the layout of flow and topology diagrams, but the service map ([CMP-048]) and the network topology ([CMP-049]) used a column layout written for DTrust. It placed nodes by depth only, drew links as curves that could cross nodes, and did not reduce crossings.
- Options: keep the DTrust column layout; lay graphs out with elkjs.
- Decision: both components lay their graphs out with the layered algorithm of elkjs 0.12.2, left to right, with links routed at right angles and fewer crossings. Tiers set by the product are kept. Link labels are placed by DTrust above the longest straight part of each link, because ELK gives labeled links a layer of their own. elkjs is loaded on demand (about 450 kB compressed) and the map shows a skeleton until the layout is ready. Keyboard movement, names and the table view do not change. Betha compared screenshots of both layouts on 2026-12-16 and chose elkjs, so the column layout is not kept. License: EPL-2.0 or GPL-3.0-or-later. The license check under [ENG-002] rule 4 passed on 2026-12-16: Betha confirmed that the license allows use in DTrust products.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-048], [CMP-049], [ENG-002].

### DEC-059 The monitoring components move to Preview
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: DTrust Research and Development, DevOps
- Context: the components built for security, network and application monitoring were Preview candidates in `@balxor/react/labs` ([DEC-048] to [DEC-058]): time range picker ([CMP-038]), sparkline ([CMP-039]), meter ([CMP-040]), donut chart ([CMP-041]), heatmap ([CMP-042]), dashboard grid ([CMP-043]), widget ([CMP-044]), query editor ([CMP-045]), log viewer ([CMP-046]), trace waterfall ([CMP-047]), service map ([CMP-048]), network topology ([CMP-049]), uptime bar ([CMP-050]) and slider ([CMP-051]), and the combo box and multiselect ([CMP-005]), text area ([CMP-004]), header user menu ([CMP-014]), toast ([CMP-015]) and advanced data table ([CMP-017]) variants. They were proposed for the [CON-002] exit gate into Preview.
- Options: keep them in Labs until more evidence exists; accept them into Preview.
- Decision: the Design System Lead, Betha Morrison, accepts all of them into Preview. They are exported from `@balxor/react` with the `preview_` prefix ([REL-001]), their stories move to the Preview group, and `@balxor/react/labs` is empty again. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests and are used in the Security overview pilot ([DEC-037]) and the Service health pilot ([DEC-053]). Components are built in React only ([DEC-023]). The graph layout uses elkjs, whose license check passed ([DEC-058]).
  - Accessibility: the automated tests, including keyboard and focus tests, pass. Betha reported on 2026-12-16 that the design review in Storybook and the NVDA screen reader test passed.
  - Business impact: as stated in [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-004], [CMP-005], [CMP-014], [CMP-015], [CMP-017], [CMP-038] to [CMP-051], [ENG-002].
- Correction (2026-12-16): when the components moved, 14 of them had no playground story, which [CON-003] requires next to the default story: the advanced data table, toast, text area, slider, header user menu, property list, structured list, meter, donut chart, heatmap, widget, service map, trace waterfall and uptime bar. Betha noticed the gap in Storybook. The playground stories and their visual regression baselines were added the same day, so the Definition of Done is now met.

### DEC-060 Guidance for coding agents in product repositories
- Date: 2026-12-16
- Status: accepted
- Owner: Engineering Lead (core)
- Consulted: Design System Lead
- Context: product teams write interface code with coding agents: Claude Code, OpenAI Codex, Gemini CLI, GitHub Copilot in VS Code, OpenCode, Hermes Agent and harnesses for DeepSeek models. Each tool reads its own instruction files, and none of them knows the DTrust packages, specifications or quality rules unless the product repository tells it. Agents then write their own components, raw colors and stock interface text, which [QA-003] and [DOC-004] forbid.
- Options: ask each product team to write its own agent instructions; publish the guidance as a web page; run a Model Context Protocol server that answers questions about DTrust; ship the guidance as a package that writes the instruction file of each tool into the product repository.
- Decision: at the request of Betha Morrison, the Design System Lead, DTrust ships the package `@balxor/agents` ([ENG-003]). Its tool `dtrust-agents` writes one generated guidance file, a copy of the DTrust documents, a marked section in `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` and `.github/copilot-instructions.md`, and an agent skill. The guidance is generated from the documents and the `@balxor/react` exports, and CI fails when it is out of date. A server is not built: files reach every listed tool, work offline, need no hosting and are reviewed in the product's pull requests. Product-written instructions would drift from the system, and a web page is not read by agents unless the product points them to it.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [ENG-003] (new), [ENG-002], [DS-001], [QA-002].

### DEC-061 Documents state DTrust rules on their own
- Date: 2026-12-16
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: Many documents explained a rule by pointing to the outside design systems that DTrust had studied, kept their links in a front matter field and listed them in a reference map. The DTrust rules were already complete without those pointers, and the comparisons are internal working material that does not belong in the published system.
- Options: keep the source references; state every rule in DTrust terms only.
- Decision: documents, decision records, code comments, token descriptions and the coding agent guidance state DTrust rules on their own and do not name or link outside design systems as a source. The reference map and the front matter field for source links are removed, and the traceability matrix no longer lists source links. Earlier decision records keep their numbers and their decisions and are reworded without the source names. Third-party packages that DTrust uses, such as the IBM Plex fonts and `lucide-react`, keep their names, because products install them. The scatter and box plots that [FND-008] sent to a third-party chart library are instead added to the chart component ([CMP-036]) when a product asks for them.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [DOC-001], [DS-001], [FND-008], [ENG-002] and every document that named a source.

### DEC-062 Packages on GitHub Packages and Storybook on GitHub Pages
- Date: 2026-12-19
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: the packages could be used only from a copy of the repository, and Storybook only on the computer of a developer. Product teams need to install the packages and to look at the components in a browser. GitHub Packages accepts an npm package only under the name of the account that owns it, and the repository belongs to the account `balxor`. The packages carried the scope `@dtrust` until this decision.
- Options: create a GitHub organization named `dtrust` and keep the scope; rename the scope to `@balxor`; publish on npmjs.com.
- Decision: the package scope is `@balxor`. All packages are published to GitHub Packages by a workflow that runs on a version tag ([REL-002]), and Storybook is published to GitHub Pages after every push to `main` ([ENG-001]). The name of the design system, the CSS prefix `dt`, the attribute `data-dt-theme` and the tool `dtrust-agents` do not change. Version 0.2.0 is the first version in the registry, and every package has that version. Earlier decision records use the new package names. The cost accepted with this choice is that every installation needs a GitHub token with the scope `read:packages` ([ENG-002]).
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [ENG-001], [ENG-002], [ENG-003], [QA-002], [REL-002] and every document that names a package.

### DEC-063 Code for the specified variants that were missing
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: a comparison of the specifications with the code found ten components whose specification describes a variant that the React package did not contain, although the inventory listed them as done. Below the `md` breakpoint the side navigation was hidden and nothing opened it. [DEC-043] had postponed the context menu until a product needs it.
- Options: remove the variants from the specifications; build them one at a time as products ask; build all ten now.
- Decision: all ten are built. A variant that extends an existing export stays with the component in Preview: the password field ([CMP-004]), expandable search ([CMP-009]), icon segments ([CMP-011]), the side navigation with groups, icons, a rail and a menu button ([CMP-014]), and "Ask" in the command palette ([CMP-025]). A variant with an export of its own is a Preview candidate in `@balxor/react/labs` until the design review and the NVDA test: `Dropdown` ([CMP-005]), `Loading` ([CMP-016]), `SelectableTag` and `OperationalTag` ([CMP-018]), `ClickableTile`, `TileGroup` and `ExpandableTile` ([CMP-019]), and `ContextMenu` ([CMP-023]). This replaces the part of [DEC-043] that postponed the context menu. The stakeholder teams and business value are those of [DEC-017]. The comparison covered variants. States that a specification lists and the code does not yet have, such as a disabled segment in the content switcher, remain to be checked.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-004], [CMP-005], [CMP-009], [CMP-011], [CMP-014], [CMP-016], [CMP-018], [CMP-019], [CMP-023], [CMP-025], [CMP-042], [FND-007].

### DEC-064 The specified variants move to Preview, and version 0.3.0
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: the variants of five components were Preview candidates in `@balxor/react/labs` ([DEC-063]): dropdown ([CMP-005]), loading for a region or a page ([CMP-016]), selectable and operational tag ([CMP-018]), clickable, selectable and expandable tile ([CMP-019]) and context menu ([CMP-023]). The packages in the registry are version 0.2.0 and contain none of the variants of [DEC-063].
- Options: keep the variants in Labs until a pilot uses them; accept them into Preview. For the release: follow the two week cadence of [REL-002] with a prerelease; release version 0.3.0 at once.
- Decision: the Design System Lead, Betha Morrison, accepts the variants into Preview and releases version 0.3.0. They are exported from `@balxor/react` with the `preview_` prefix ([REL-001]), their stories move to the Preview group, and `@balxor/react/labs` is empty again. No prerelease is published: the Design System Lead approved the stable release directly after the review. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the variants are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests. They are shown in Storybook and are not used in a pilot yet.
  - Accessibility: the automated tests, including keyboard and focus tests, pass. Betha reported on 2026-12-20 that the design review in Storybook and the NVDA screen reader test passed, for these variants and for the ones that [DEC-063] added to components in Preview.
  - Business impact: as stated in [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-005], [CMP-016], [CMP-018], [CMP-019], [CMP-023], [ENG-002].

### DEC-065 Six components for page structure, schedules and history
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: a review of the components against the page templates and patterns found parts that the documents name and the system did not have. [PAT-001] describes a page header, anchor navigation for long forms, and a Schedule template with a Gantt chart and a bottom drawer. [PAT-004] and [QA-003] [DQ-04] require empty and error states. Incident pages need the history of an incident. The pilots built the page header and the empty state by hand.
- Options: leave these parts to the products; use a separate Gantt library; build them with DTrust tokens and the keyboard model of the existing tree grids.
- Decision: six components are Preview candidates in `@balxor/react/labs`: page header ([CMP-052]), anchor navigation ([CMP-053]), empty state and error page ([CMP-054]), bottom drawer ([CMP-055]), event timeline ([CMP-056]) and Gantt schedule ([CMP-057]). The schedule shows dates and does not change them by dragging: tasks are edited in a form, which also works with the keyboard. A fourth pilot page, Maintenance schedule, uses all six, and the pilot shows the error page for an unknown address. [FND-007] adds five icons. The stakeholder teams and business value are those of [DEC-017]. The heatmap ([CMP-042]) now scrolls inside its frame below the `lg` breakpoint, because it still made the Security overview pilot wider than the window between the `md` and `lg` breakpoints.
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-052] to [CMP-057] (new), [CMP-001], [CMP-012], [CMP-021], [CMP-042], [ENG-002], [FND-007], [PAT-001], [PAT-004], [PAT-007].

### DEC-066 The page structure, schedule and history components move to Preview
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: six components were Preview candidates in `@balxor/react/labs` ([DEC-065]): page header ([CMP-052]), anchor navigation ([CMP-053]), empty state and error page ([CMP-054]), bottom drawer ([CMP-055]), event timeline ([CMP-056]) and Gantt schedule ([CMP-057]). During the review Betha found two layout faults, which were corrected the same day: the error icon of the anchor navigation stood far from its link text, and the times in the event timeline did not line up.
- Options: keep the components in Labs until more evidence exists; move them to Preview.
- Decision: the components move to Preview. They are exported from `@balxor/react` with the `preview_` prefix ([REL-001]), their stories move to the Preview group, and `@balxor/react/labs` is empty again. The version in the registry, 0.3.0, does not contain them; they are part of the next release. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests and are used in the Maintenance schedule pilot ([DEC-065]).
  - Accessibility: the automated tests, including keyboard and focus tests, pass. Betha reported on 2026-12-20 that the design review in Storybook and the NVDA screen reader test passed.
  - Business impact: as stated in [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-052] to [CMP-057].

### DEC-067 Version 0.4.0
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: version 0.3.0 in the registry does not contain the page header ([CMP-052]), anchor navigation ([CMP-053]), empty state and error page ([CMP-054]), bottom drawer ([CMP-055]), event timeline ([CMP-056]) and Gantt schedule ([CMP-057]), which moved to Preview with [DEC-066].
- Options: follow the two week cadence of [REL-002] with a prerelease; release version 0.4.0 at once.
- Decision: the Design System Lead, Betha Morrison, releases version 0.4.0 of the five packages at once, without a prerelease. It adds the six components and five icons ([FND-007]). The heatmap ([CMP-042]) scrolls inside its frame below the `lg` breakpoint. No export is removed or renamed.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: none.

### DEC-068 Ten features added to components in Preview
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: a review of the components found ten features that products for monitoring and security need and that seven components in Preview did not have. Betha asked for them on 2026-12-20.
- Options: build each feature as a new component in Labs; add the features to the existing components in Preview.
- Decision: the features are added to the existing components, as [DEC-063] did for the specified variants. Each one is used only when the product asks for it, with one exception: the scroll buttons of the tabs appear on their own when the tabs do not fit.
  - Data table ([CMP-017]): columns that the user resizes, reorders and pins; virtual rows for thousands of records; grouped and nested rows; editing in cells.
  - Date picker ([CMP-028]): dates in the format of the user's locale, which replaces the limit to ISO dates of [DEC-038], and a month variant.
  - Chart ([CMP-036]): bars and lines in one chart with one shared axis, a range band, a scatter plot and a box plot.
  - Tabs ([CMP-010]): icons, closable tabs and scroll buttons. Menu ([CMP-023]): submenus and items with a check mark. Tree view ([CMP-035]): selection of several nodes. Slider ([CMP-051]): a range with two handles.
  - Two icons are added: `Pencil` and `Pin` ([FND-007]).
  - One fault is corrected: the header of a right-aligned column in the data table is now right-aligned, as [CMP-017] requires.
  - The automated tests pass. The design review and the screen reader test of the new features by a person are open. The features are in Storybook and not yet used in a pilot.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-010], [CMP-017], [CMP-023], [CMP-028], [CMP-035], [CMP-036], [CMP-051], [FND-007], [FND-008], [PAT-002].

### DEC-069 Version 0.5.0
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: version 0.4.0 in the registry does not contain the ten features that [DEC-068] added to components in Preview. Betha reported on 2026-12-20 that the design review in Storybook and the NVDA screen reader test of these features passed, which closes the two open checks of [DEC-068].
- Options: follow the two week cadence of [REL-002] with a prerelease; release version 0.5.0 at once.
- Decision: the Design System Lead, Betha Morrison, releases version 0.5.0 of the five packages at once, without a prerelease. It adds the features of [DEC-068] and two icons ([FND-007]). The features stay in Preview with the components they belong to. No export is removed or renamed.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: none.

### DEC-070 One shared skill for the coding agents
- Date: 2026-12-20
- Status: accepted
- Owner: Engineering Lead (core)
- Consulted: Design System Lead
- Context: Betha Morrison, the Design System Lead, asked for the DTrust skill in OpenAI Codex, OpenCode, GitHub Copilot, Hermes Agent and the DeepSeek harnesses. The documentation of these tools on 2026-12-20 shows that each one reads `.agents/skills/` in the repository, where `dtrust-agents` already writes the skill ([DEC-060]). The README did not name the tools. Hermes Agent and CodeWhale load the skill only after the user trusts the repository, and Codex can show a name and a starting prompt from a file of its own.
- Options: write a copy of the skill into the folder of each tool; keep one skill in the shared folder and add what a single tool needs.
- Decision: one skill in `.agents/skills/dtrust/` serves all five tools and CodeWhale. `dtrust-agents` also writes `agents/openai.yaml` for Codex, and `init` prints which tools read the skill and which need a trust step. Copies are not written, because OpenCode, GitHub Copilot, Hermes Agent, DeepSeek Harness and CodeWhale would each have two copies of the same skill.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [ENG-003].

### DEC-071 Codes in documents are links
- Date: 2026-12-20
- Status: accepted
- Owner: Product Manager (core)
- Consulted: Design System Lead
- Context: Betha Morrison, the Design System Lead, asked on 2026-12-20 for a check of all documents: correct what is outdated, remove what is obsolete, and make every code a link. The documents named other documents, decisions and quality rules by code as plain text, so a reader had to search for each one. The check also found statements that no longer matched the repository, and rules for parts that do not exist, written as if they did.
- Options: write each link by hand; let `scripts/doctrace.py` write the links and fail when one is missing or broken.
- Decision: `python scripts/doctrace.py links` turns every code into a link, and `validate` fails on a code without a link, a link to a missing file or heading, and a decision or rule that does not exist ([DOC-001], [DOC-003]). The outdated statements are corrected. [ENG-002] lists the parts that do not exist yet, and the documents that set their rules refer to that list.
- Principle applied ([DS-002]): P6 Traceability.
- Documents changed: every document, as a patch version for the links. With changes to the content: [CMP-001], [CMP-020], [CMP-038] to [CMP-051], [CON-004], [DOC-001], [DOC-003], [ENG-001], [ENG-002], [FND-002], [FND-003], [FND-004], [FND-008], [GOV-003], [PAT-003], [QA-002], [REL-002], [REL-004].

### DEC-072 Ten components for rules, people, places and guidance
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: a review of the system against the needs of security monitoring, network and application performance monitoring and analytics dashboards found components that these products need and the system did not have. Betha asked for the ten with medium priority. [PAT-004] already names two of them, the setup checklist and the sequence of tips.
- Options: leave these parts to the products; add a map library and a chart library; build them with DTrust tokens, the existing inputs and the keyboard model of the existing charts.
- Decision: ten components are Preview candidates in `@balxor/react/labs`: condition builder ([CMP-058]), time picker ([CMP-059]), avatar and person ([CMP-060]), toolbar ([CMP-061]), geographic map ([CMP-062]), Sankey chart ([CMP-063]), setup checklist ([CMP-064]), guided tip ([CMP-065]), document viewer ([CMP-066]) and count badge ([CMP-067]). They add no runtime dependency.
  - The map uses coastlines from Natural Earth, which are in the public domain, and has no borders between countries. It loads nothing from another server.
  - The PDF viewer of the browser shows PDF files. The document viewer never renders a file as HTML.
  - The condition builder returns data and not a query, so the server stays responsible for the query.
  - Tabs ([CMP-010]) and the side navigation ([CMP-014]) can show a count.
  - The text of an empty dropdown ([CMP-005]) now uses `text-secondary`. The text is the content of a button, and `text-placeholder` did not reach the contrast of 4.5:1 that [QA-001] requires.
  - The error icon of a number input ([CMP-029]) without step buttons stands at the edge of the field.
  - A fifth pilot page, Detection rules, uses all ten. [FND-007] adds seven icons. The stakeholder teams and business value are those of [DEC-017].
- Principle applied ([DS-002]): P2 Inclusive.
- Documents changed: [CMP-058] to [CMP-067] (new), [CMP-001], [CMP-005], [CMP-010], [CMP-014], [FND-007], [FND-008], [PAT-004], [PAT-007], [QA-002].

### DEC-073 The components for rules, people, places and guidance move to Preview
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: ten components were Preview candidates in `@balxor/react/labs` ([DEC-072]): condition builder ([CMP-058]), time picker ([CMP-059]), avatar and person ([CMP-060]), toolbar ([CMP-061]), geographic map ([CMP-062]), Sankey chart ([CMP-063]), setup checklist ([CMP-064]), guided tip ([CMP-065]), document viewer ([CMP-066]) and count badge ([CMP-067]).
- Options: keep the components in Labs until more evidence exists; move them to Preview.
- Decision: the components move to Preview. They are exported from `@balxor/react` with the `preview_` prefix ([REL-001]), their stories move to the Preview group, and `@balxor/react/labs` is empty again. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests and are used in the Detection rules pilot ([DEC-072]).
  - Accessibility: the automated tests, including keyboard and focus tests, pass. Betha reported on 2026-12-20 that the design review in Storybook and the NVDA screen reader test passed.
  - Business impact: as stated in [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-058] to [CMP-067], [FND-008].

### DEC-074 Version 0.6.0
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: version 0.5.0 in the registry does not contain the ten components that moved to Preview with [DEC-073], or the metadata and the messages for coding agents from [DEC-070].
- Options: follow the two week cadence of [REL-002] with a prerelease; release version 0.6.0 at once.
- Decision: the Design System Lead, Betha Morrison, releases version 0.6.0 of the five packages at once, without a prerelease. It adds the ten components of [DEC-073], a count on tabs ([CMP-010]) and on navigation items ([CMP-014]), and seven icons ([FND-007]). The text of an empty dropdown ([CMP-005]) is darker, and the error icon of a number input without step buttons ([CMP-029]) stands at the edge of the field. No export is removed or renamed.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [REL-002].

### DEC-075 Split button, edit in place, treemap and event calendar
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: the review behind [DEC-072] also found four components with low priority. Products can work without them, and would otherwise build their own versions. Betha asked for all four.
- Options: wait for a request from a product; add a calendar library; build the four with DTrust tokens and the existing menu, field and chart parts.
- Decision: four components are Preview candidates in `@balxor/react/labs`: split button ([CMP-068]), edit in place ([CMP-069]), treemap ([CMP-070]) and event calendar ([CMP-071]). They add no runtime dependency.
  - The main button of a split button keeps its action. It does not take over the variant that was chosen last.
  - Edit in place saves when the user leaves the field, as an editable table cell does ([CMP-017]).
  - The event calendar shows events and does not move them by dragging. Below 560px it is a list.
  - A menu ([CMP-023]) now opens to the other side when it would leave the window on a narrow page.
  - The Maintenance schedule pilot uses all four. The stakeholder teams and business value are those of [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-068] to [CMP-071] (new), [CMP-001], [CMP-002], [CMP-023], [CMP-057], [FND-007], [FND-008], [PAT-001].

### DEC-076 Split button, edit in place, treemap and event calendar move to Preview
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: four components were Preview candidates in `@balxor/react/labs` ([DEC-075]): split button ([CMP-068]), edit in place ([CMP-069]), treemap ([CMP-070]) and event calendar ([CMP-071]).
- Options: keep the components in Labs until more evidence exists; move them to Preview.
- Decision: the components move to Preview. They are exported from `@balxor/react` with the `preview_` prefix ([REL-001]), their stories move to the Preview group, and `@balxor/react/labs` is empty again. The exit gate criteria are met as follows:
  - Evidence of need from two product teams: the same teams and products as [DEC-018].
  - No duplication: the components are the only implementations of their specifications ([CMP-001]).
  - Feasibility: the React components pass their tests and are used in the Maintenance schedule pilot ([DEC-075]).
  - Accessibility: the automated tests, including keyboard and focus tests, pass. Betha reported on 2026-12-20 that the design review in Storybook and the NVDA screen reader test passed.
  - Business impact: as stated in [DEC-017].
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [CMP-001], [CMP-068] to [CMP-071].

### DEC-077 Version 0.7.0
- Date: 2026-12-20
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: version 0.6.0 in the registry does not contain the four components that moved to Preview with [DEC-076].
- Options: follow the two week cadence of [REL-002] with a prerelease; release version 0.7.0 at once.
- Decision: the Design System Lead, Betha Morrison, releases version 0.7.0 of the five packages at once, without a prerelease. It adds the four components of [DEC-076]. A menu ([CMP-023]) now opens to the other side when it would leave the window on a narrow page. No export is removed or renamed.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [REL-002].

### DEC-078 Version 0.7.1
- Date: 2026-12-21
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: the column settings of a data table ([CMP-017]) now open from an icon button with the `Columns3Cog` icon ([FND-007]), and a popover ([CMP-022]) stays inside the window on a narrow page. Version 0.7.0 in the registry does not contain these changes.
- Options: wait for the next minor version; release version 0.7.1 at once.
- Decision: the Design System Lead, Betha Morrison, releases version 0.7.1 of the five packages at once, without a prerelease. It adds the `hideLabel` option of the popover and the `Columns3Cog` icon. [REL-001] lists a new property as a minor change. Betha chose a patch number for this small change to components in Preview. It is an exception, not a precedent. No export is removed or renamed.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [REL-002].

### DEC-079 DTrust brand palette
- Date: 2026-12-21
- Status: superseded by [DEC-083]
- Owner: Betha
- Consulted: Design System Lead
- Context: DTrust has two brand colors, purple #663091 and gold #cfb63b. Two colors alone cannot cover backgrounds, text, interactive states, status and charts, and the interactive color of [DEC-003] was blue. Betha reviewed a mockup of the full palette before the change.
- Options: use purple and gold for every role; build the system around neutrals, with purple for interactive elements and gold as an accent; keep blue as the interactive color and use the brand colors only in the logo.
- Decision: the palette has a neutral ramp with a slight purple tint, a purple ramp with #663091 at grade 70, and a gold ramp with #cfb63b at grade 50 ([FND-002]). The previous purple ramp is replaced by the brand ramp.
  - Neutrals carry about 80% of a screen: backgrounds, layers, borders, text, secondary buttons and the product header.
  - Purple, about 12%, marks every interactive element: primary and tertiary buttons, links, focus, selected items and the brand background. AI tokens follow purple ([PAT-003]). Visited links become magenta, so they stay distinct from links.
  - Gold, about 3%, is the accent: `background-brand-accent` with `text-on-brand-accent`. It reaches 2.0:1 on white, so on light surfaces it is a fill with dark text, never text or an icon. It is never a status color.
  - Status colors, about 5%, keep their values: red, orange, yellow and blue for the four severity levels, green for success and blue for information. Blue stays for information, sequential charts and the blue tag.
  - The categorical chart colors start with purple, teal and gold ([FND-008]).
  - The values for each theme are in [FND-003]. Gray 90 uses lighter text, link, focus and information values because its layers are lighter. Every contrast pairing passes in all four themes, so the four Gray 90 chart exceptions of [DEC-033] are closed ([QA-001]).
  - A Foundations, Color page in Storybook shows the ramps, the semantic tokens, the status colors, the chart colors and these rules.
- Principle applied ([DS-002]): P2 Inclusive, P5 Consistency.
- Documents changed: [FND-002] 2.0.0, [FND-003] 1.7.0, [FND-008] 1.7.0, [FND-001] 1.5.2, [QA-001] 1.7.0, [QA-003] 2.2.0.

### DEC-080 Gold accent in the header and the tag
- Date: 2026-12-21
- Status: accepted
- Owner: Betha
- Consulted: Design System Lead
- Context: [DEC-079] made gold the DTrust accent and added `background-brand-accent`, but no component used it.
- Options: leave gold to product teams; use it in a few named places in core components.
- Decision: gold appears in two places. The header shows the DTrust brand mark before the product name: a purple square and a narrow gold bar ([CMP-014]). The mark is on by default and turns off when a client logo replaces it. The tag gets a gold color for the highlight variant, with dark text, to mark a new or featured item ([CMP-018]). Gold stays out of status, severity, buttons and links ([FND-002]). The data table has no pinned or featured row marker and the avatar has no color options, so gold is not added there.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [FND-002] 2.1.0, [CMP-014] 2.12.0, [CMP-018] 2.10.0.

### DEC-081 Pinned rows in the data table and avatar colors
- Date: 2026-12-21
- Status: accepted
- Owner: Betha
- Consulted: Design System Lead
- Context: [DEC-080] left two uses of gold for later, because the data table had no way to mark a row and the avatar had no color options.
- Options: let products build a row marker and avatar colors themselves; add both to the components in Preview.
- Decision: the advanced data table can show a star button at the start of each row that pins the row ([CMP-017]). A pinned row has a gold star. Its outline is Gold 80 in light themes and Gold 40 in dark themes, so it reaches 3:1 on every row background. The product or the table keeps the pinned rows, and pinned rows can come first in the sort order. The star works with selection, sorting, virtual, grouped and nested rows. The `Star` icon is added ([FND-007]). The avatar gets a color option for its initials: neutral by default, purple for the signed in user, gold for a featured person ([CMP-060]). Every text color on these fills reaches 4.5:1 in every theme ([FND-002]).
- Principle applied ([DS-002]): P2 Inclusive, P5 Consistency.
- Documents changed: [FND-002] 2.2.0, [FND-007] 2.17.0, [CMP-017] 1.14.0, [CMP-060] 1.1.0.

### DEC-082 Version 0.8.0
- Date: 2026-12-21
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: version 0.7.1 in the registry does not contain the DTrust brand palette ([DEC-079]), the gold accent in the header and the tag ([DEC-080]), pinned rows and avatar colors ([DEC-081]), or the modal footer fix ([CMP-020]).
- Options: wait for the two week cadence of [REL-002] with a prerelease; release version 0.8.0 at once.
- Decision: the Design System Lead, Betha Morrison, releases version 0.8.0 of the five packages at once, without a prerelease. Token values change and every contrast pairing passes; new tokens, the `Star` icon and new properties are added. [REL-001] lists these as minor changes. The labels of modal footer buttons are now centered vertically. No export, token or property is removed or renamed. Every product changes its look: the interactive color moves from blue to purple and the grays to the neutral ramp, so the release notes state this first.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [REL-002].

### DEC-083 Gray surfaces and blue interaction restored, gold kept as the accent
- Date: 2026-12-21
- Status: accepted
- Owner: Betha
- Consulted: Design System Lead
- Context: in version 0.8.0 ([DEC-079]) the surfaces moved to a neutral ramp with a purple tint, and buttons, links, focus and selected items moved to purple. On real screens, selected table rows read as purple, and purple buttons and links drew too much attention. Betha asked for the colors from before [DEC-079], with gray surfaces that follow the theme.
- Options: keep the purple-tinted surfaces and only make selection gray; restore the colors of version 0.7.1 and keep gold as the accent.
- Decision: the palette and the theme values return to those of [DEC-003], as in version 0.7.1 ([FND-002], [FND-003]). The neutral ramp is removed and the purple ramp gets its previous values. Gray carries the backgrounds, layers, fields, borders, text and selected rows and items. Blue is again the brand and interactive color: buttons, links, focus, highlight, the brand background and AI tokens. Visited links are purple again. The categorical chart order of [DEC-033] returns, with the four Gray 90 chart exceptions ([FND-008], [QA-001]). What stays from [DEC-079], [DEC-080] and [DEC-081]: the gold ramp, `background-brand-accent` and `text-on-brand-accent`, the gold bar of the brand mark, the gold tag, the gold star of a pinned row and the gold avatar. The DTrust identity stays purple #663091 with gold: the palette keeps #663091 as the single primitive `brand.purple`, used only by the square of the brand mark ([CMP-014]) and the purple avatar ([CMP-060]), each through its own component token. Buttons, links, focus and selection never use it. Every contrast pairing that passed in version 0.7.1 passes again, and the gold pairings pass on the gray layers.
- Principle applied ([DS-002]): P4 User first, P5 Consistency.
- Documents changed: [FND-001] 1.5.3, [FND-002] 3.0.0, [FND-003] 1.8.0, [FND-008] 1.8.0, [QA-001] 1.8.0, [QA-003] 2.3.0, [CMP-014] 2.13.0, [CMP-060] 1.2.0.

### DEC-084 Version 0.9.0
- Date: 2026-12-21
- Status: accepted
- Owner: Design System Lead
- Consulted: Betha
- Context: version 0.8.0 in the registry has the purple-tinted surfaces and the purple buttons, links and selection that [DEC-083] reverses.
- Options: wait for the two week cadence of [REL-002] with a prerelease; release version 0.9.0 at once.
- Decision: the Design System Lead, Betha Morrison, releases version 0.9.0 of the five packages at once, without a prerelease. The interface colors return to those of version 0.7.1, the gold accent and the brand mark in purple #663091 stay, and the features of version 0.8.0 stay. Token values change and every contrast pairing passes or is a listed exception; the component tokens of the avatar and the UI shell are added. [REL-001] lists these as minor changes. The primitive neutral ramp is removed; products do not use primitives ([FND-001]). No export, semantic token or property is removed or renamed.
- Principle applied ([DS-002]): P5 Consistency.
- Documents changed: [REL-002].

## Open decisions

None. A new open item is added here with the document that needs it.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-001]: ../10-components/CMP-001-component-inventory.md
[CMP-002]: ../10-components/CMP-002-button.md
[CMP-003]: ../10-components/CMP-003-link.md
[CMP-004]: ../10-components/CMP-004-text-input.md
[CMP-005]: ../10-components/CMP-005-select.md
[CMP-006]: ../10-components/CMP-006-checkbox.md
[CMP-007]: ../10-components/CMP-007-radio-button.md
[CMP-008]: ../10-components/CMP-008-toggle.md
[CMP-009]: ../10-components/CMP-009-search.md
[CMP-010]: ../10-components/CMP-010-tabs.md
[CMP-011]: ../10-components/CMP-011-content-switcher.md
[CMP-012]: ../10-components/CMP-012-breadcrumb.md
[CMP-013]: ../10-components/CMP-013-pagination.md
[CMP-014]: ../10-components/CMP-014-ui-shell.md
[CMP-015]: ../10-components/CMP-015-notification.md
[CMP-016]: ../10-components/CMP-016-loading.md
[CMP-017]: ../10-components/CMP-017-data-table.md
[CMP-018]: ../10-components/CMP-018-tag.md
[CMP-019]: ../10-components/CMP-019-tile.md
[CMP-020]: ../10-components/CMP-020-modal.md
[CMP-021]: ../10-components/CMP-021-side-panel.md
[CMP-022]: ../10-components/CMP-022-popover.md
[CMP-023]: ../10-components/CMP-023-menu.md
[CMP-024]: ../10-components/CMP-024-accordion.md
[CMP-025]: ../10-components/CMP-025-command-palette.md
[CMP-026]: ../10-components/CMP-026-ai-label.md
[CMP-027]: ../10-components/CMP-027-status-indicator.md
[CMP-028]: ../10-components/CMP-028-date-picker.md
[CMP-029]: ../10-components/CMP-029-number-input.md
[CMP-030]: ../10-components/CMP-030-form.md
[CMP-031]: ../10-components/CMP-031-file-uploader.md
[CMP-032]: ../10-components/CMP-032-progress-indicator.md
[CMP-033]: ../10-components/CMP-033-code-snippet.md
[CMP-034]: ../10-components/CMP-034-structured-list.md
[CMP-035]: ../10-components/CMP-035-tree-view.md
[CMP-036]: ../10-components/CMP-036-chart.md
[CMP-037]: ../10-components/CMP-037-notification-panel.md
[CMP-038]: ../10-components/CMP-038-time-range-picker.md
[CMP-039]: ../10-components/CMP-039-sparkline.md
[CMP-040]: ../10-components/CMP-040-meter.md
[CMP-041]: ../10-components/CMP-041-donut-chart.md
[CMP-042]: ../10-components/CMP-042-heatmap.md
[CMP-043]: ../10-components/CMP-043-dashboard-grid.md
[CMP-044]: ../10-components/CMP-044-widget.md
[CMP-045]: ../10-components/CMP-045-query-editor.md
[CMP-046]: ../10-components/CMP-046-log-viewer.md
[CMP-047]: ../10-components/CMP-047-trace-waterfall.md
[CMP-048]: ../10-components/CMP-048-service-map.md
[CMP-049]: ../10-components/CMP-049-network-topology.md
[CMP-050]: ../10-components/CMP-050-uptime-bar.md
[CMP-051]: ../10-components/CMP-051-slider.md
[CMP-052]: ../10-components/CMP-052-page-header.md
[CMP-053]: ../10-components/CMP-053-anchor-navigation.md
[CMP-054]: ../10-components/CMP-054-empty-state.md
[CMP-055]: ../10-components/CMP-055-bottom-drawer.md
[CMP-056]: ../10-components/CMP-056-event-timeline.md
[CMP-057]: ../10-components/CMP-057-gantt-schedule.md
[CMP-058]: ../10-components/CMP-058-condition-builder.md
[CMP-059]: ../10-components/CMP-059-time-picker.md
[CMP-060]: ../10-components/CMP-060-avatar-and-person.md
[CMP-061]: ../10-components/CMP-061-toolbar.md
[CMP-062]: ../10-components/CMP-062-geographic-map.md
[CMP-063]: ../10-components/CMP-063-sankey-chart.md
[CMP-064]: ../10-components/CMP-064-setup-checklist.md
[CMP-065]: ../10-components/CMP-065-guided-tip.md
[CMP-066]: ../10-components/CMP-066-document-viewer.md
[CMP-067]: ../10-components/CMP-067-count-badge.md
[CMP-068]: ../10-components/CMP-068-split-button.md
[CMP-069]: ../10-components/CMP-069-edit-in-place.md
[CMP-070]: ../10-components/CMP-070-treemap.md
[CMP-071]: ../10-components/CMP-071-event-calendar.md
[CON-001]: ../02-contribution/CON-001-contribution-model.md
[CON-002]: ../02-contribution/CON-002-asset-lifecycle.md
[CON-003]: ../02-contribution/CON-003-definition-of-done.md
[CON-004]: ../02-contribution/CON-004-labs.md
[DEC-003]: #dec-003-brand-color
[DEC-005]: #dec-005-code-frameworks-and-supporting-libraries
[DEC-011]: #dec-011-expressive-moments-control-sizes-command-palette-saved-views-and-agent-controls
[DEC-012]: #dec-012-corner-radius-fixed-width-limit-and-telemetry-retention
[DEC-013]: #dec-013-token-source-and-build
[DEC-014]: #dec-014-gray-90-contrast-fixes
[DEC-015]: #dec-015-component-inventory-and-specifications
[DEC-016]: #dec-016-component-pilot-and-its-findings
[DEC-017]: #dec-017-pilot-components-become-preview-candidates
[DEC-018]: #dec-018-pilot-components-move-to-preview
[DEC-019]: #dec-019-two-stakeholder-teams-an-angular-package-and-a-tailwind-theme
[DEC-020]: #dec-020-frameworks-limited-to-react-and-angular
[DEC-021]: #dec-021-no-design-tool-library
[DEC-023]: #dec-023-react-only
[DEC-024]: #dec-024-tags-use-the-small-radius
[DEC-025]: #dec-025-square-notifications
[DEC-026]: #dec-026-ghost-action-button-in-inline-notifications
[DEC-027]: #dec-027-notification-action-hover-follows-the-status-color
[DEC-028]: #dec-028-design-review-of-the-15-preview-components-passed
[DEC-029]: #dec-029-visual-regression-tests-with-playwright-in-a-container
[DEC-031]: #dec-031-icons-foundation-and-no-pictograms
[DEC-033]: #dec-033-data-visualization-foundation-and-chart-tokens
[DEC-035]: #dec-035-dialogs-notifications-disabled-and-read-only-states-and-overflow-content
[DEC-036]: #dec-036-checkbox-radio-button-and-toggle-get-code-as-preview-candidates
[DEC-037]: #dec-037-four-severity-levels-security-sample-data-and-a-security-overview-pilot
[DEC-038]: #dec-038-dtrust-chart-component-and-code-for-number-input-date-picker-and-form
[DEC-039]: #dec-039-banner-and-notification-panel-are-provided
[DEC-040]: #dec-040-one-corner-radius-for-controls-and-surfaces
[DEC-041]: #dec-041-square-corners-for-all-controls-and-surfaces
[DEC-043]: #dec-043-code-for-overlay-and-navigation-components
[DEC-045]: #dec-045-code-for-the-remaining-supporting-components
[DEC-048]: #dec-048-more-chart-types-and-chart-features-for-monitoring
[DEC-053]: #dec-053-trace-waterfall-and-service-map
[DEC-057]: #dec-057-toast-text-area-slider-and-header-user-menu-in-labs
[DEC-058]: #dec-058-lay-out-graphs-with-elkjs
[DEC-060]: #dec-060-guidance-for-coding-agents-in-product-repositories
[DEC-061]: #dec-061-documents-state-dtrust-rules-on-their-own
[DEC-063]: #dec-063-code-for-the-specified-variants-that-were-missing
[DEC-065]: #dec-065-six-components-for-page-structure-schedules-and-history
[DEC-066]: #dec-066-the-page-structure-schedule-and-history-components-move-to-preview
[DEC-068]: #dec-068-ten-features-added-to-components-in-preview
[DEC-070]: #dec-070-one-shared-skill-for-the-coding-agents
[DEC-072]: #dec-072-ten-components-for-rules-people-places-and-guidance
[DEC-073]: #dec-073-the-components-for-rules-people-places-and-guidance-move-to-preview
[DEC-075]: #dec-075-split-button-edit-in-place-treemap-and-event-calendar
[DEC-076]: #dec-076-split-button-edit-in-place-treemap-and-event-calendar-move-to-preview
[DEC-079]: #dec-079-dtrust-brand-palette
[DEC-080]: #dec-080-gold-accent-in-the-header-and-the-tag
[DEC-081]: #dec-081-pinned-rows-in-the-data-table-and-avatar-colors
[DEC-083]: #dec-083-gray-surfaces-and-blue-interaction-restored-gold-kept-as-the-accent
[DOC-001]: ../07-documentation/DOC-001-documentation-standard.md
[DOC-002]: ../07-documentation/DOC-002-traceability-matrix.md
[DOC-003]: ../07-documentation/DOC-003-change-impact-procedure.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DQ-01]: ../04-quality/QA-003-design-quality-rules.md#dq-01
[DQ-04]: ../04-quality/QA-003-design-quality-rules.md#dq-04
[DQ-12]: ../04-quality/QA-003-design-quality-rules.md#dq-12
[DQ-14]: ../04-quality/QA-003-design-quality-rules.md#dq-14
[DQ-17]: ../04-quality/QA-003-design-quality-rules.md#dq-17
[DQ-19]: ../04-quality/QA-003-design-quality-rules.md#dq-19
[DQ-23]: ../04-quality/QA-003-design-quality-rules.md#dq-23
[DQ-26]: ../04-quality/QA-003-design-quality-rules.md#dq-26
[DQ-27]: ../04-quality/QA-003-design-quality-rules.md#dq-27
[DS-001]: ../00-system/DS-001-system-overview.md
[DS-002]: ../00-system/DS-002-principles.md
[ENG-001]: ../05-engineering/ENG-001-design-to-code-workflow.md
[ENG-002]: ../05-engineering/ENG-002-package-architecture.md
[ENG-003]: ../05-engineering/ENG-003-coding-agent-guidance.md
[FND-001]: ../03-foundations/FND-001-token-architecture.md
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[FND-003]: ../03-foundations/FND-003-themes.md
[FND-004]: ../03-foundations/FND-004-spacing-and-layout.md
[FND-005]: ../03-foundations/FND-005-typography.md
[FND-006]: ../03-foundations/FND-006-motion.md
[FND-007]: ../03-foundations/FND-007-icons.md
[FND-008]: ../03-foundations/FND-008-data-visualization.md
[GLO-001]: ../08-reference/GLO-001-glossary.md
[GOV-001]: GOV-001-operating-model.md
[GOV-002]: GOV-002-governance-and-decision-rights.md
[GOV-003]: GOV-003-support-and-intake.md
[PAT-001]: ../09-patterns/PAT-001-page-templates.md
[PAT-002]: ../09-patterns/PAT-002-save-and-collection-patterns.md
[PAT-003]: ../09-patterns/PAT-003-ai-interaction-patterns.md
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: ../09-patterns/PAT-005-command-palette-and-keyboard-shortcuts.md
[PAT-006]: ../09-patterns/PAT-006-forms.md
[PAT-007]: ../09-patterns/PAT-007-filtering.md
[PAT-008]: ../09-patterns/PAT-008-dialogs.md
[PAT-009]: ../09-patterns/PAT-009-notifications.md
[PAT-010]: ../09-patterns/PAT-010-disabled-and-read-only-states.md
[PAT-011]: ../09-patterns/PAT-011-overflow-content.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
[REL-001]: ../06-release/REL-001-versioning-and-stability.md
[REL-002]: ../06-release/REL-002-release-process.md
[REL-004]: ../06-release/REL-004-deprecation-and-migration.md
