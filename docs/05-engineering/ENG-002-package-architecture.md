---
id: ENG-002
title: Package architecture
version: 1.21.2
status: approved
owner: Engineering Lead (core)
last_reviewed: 2026-12-20
depends_on: [GOV-001@1.3.0, FND-001@1.5.0]
related: [CMP-001, CMP-036, CMP-048, CMP-049, CON-004, ENG-001, ENG-003, FND-003, FND-004, FND-005, FND-007, FND-008, GOV-004, REL-001, REL-002, REL-004]
---

# Package architecture

## Repository

All core packages live in one monorepo. Packages are versioned and published together by the release workflow (REL-002).

## Packages

| Package | Content |
|---|---|
| `@balxor/tokens` | Token outputs generated from `tokens/` (ENG-001): `dist/css/tokens.css` with all four themes, `dist/scss/_tokens.scss`, `dist/js/tokens.js` with `tokens.d.ts`, and `dist/tailwind/theme.css`, the Tailwind CSS theme. Located in `packages/tokens/`. |
| `@balxor/styles` | CSS for all components, built on the tokens, with the IBM Plex font files (FND-005). Located in `packages/styles/`. |
| `@balxor/react` | React components, the only component package. Located in `packages/react/`; the components it covers are listed in CMP-001. Core components in Discovery are exported from its `@balxor/react/labs` entry point until they reach Preview (GOV-004 DEC-036); CMP-001 lists the ones it holds at present. |
| `@balxor/icons` | Icon set as React components, built on `lucide-react` with a fixed 1.5px line; the icons, sizes and usage rules are in FND-007. Located in `packages/icons/`. |
| `@balxor/agents` | The guidance for coding agents and the `dtrust-agents` tool that writes it into a product repository (ENG-003). Located in `packages/agents/`. A development dependency of products; no other package depends on it. |
| `@balxor/upgrade` | Codemods for migrations (REL-004) |
| `@balxor/labs-*` | Labs packages, published separately (CON-004) |
| `@balxor/<extension>` | Product extension packages, one per extension (GOV-001) |

DTrust builds its components in React only (GOV-004, DEC-023), so that every product uses one implementation of each component. Products style their own parts with the tokens, the Tailwind CSS theme below or Sass. DTrust does not ship Web Components. A new framework package needs a decision record.

## Registry and installation

The packages are published to the npm registry of GitHub Packages under the scope `@balxor`, the GitHub account that owns the repository (GOV-004, DEC-062). They are not on npmjs.com. REL-002 describes how they are published.

GitHub Packages asks for a token on every installation, also for public packages. Each engineer and each build environment needs:

1. A GitHub personal access token (classic) with the scope `read:packages` and no other scope. In a GitHub Actions workflow, `GITHUB_TOKEN` with the permission `packages: read` is enough once the repository has access to the packages.
2. The token in the environment variable `GITHUB_PACKAGES_TOKEN`. The token itself is never committed.
3. An `.npmrc` file at the root of the product repository, which is committed:

```
@balxor:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

The product then installs the packages it uses:

```
npm install @balxor/react @balxor/styles @balxor/icons @balxor/tokens
```

In the repository, the packages point at their source files. `npm run packages:build` writes the published form to `release/`: `@balxor/react` and `@balxor/icons` as compiled JavaScript modules with type declarations, the other packages as they are in the repository.

## Tailwind CSS

Products built with Tailwind CSS v4 use the theme in `@balxor/tokens/tailwind`:

```css
@import "tailwindcss";
@import "@balxor/tokens/css";
@import "@balxor/tokens/tailwind";
```

Rules:

1. The theme replaces the Tailwind defaults. Utilities exist only for DTrust tokens, so `bg-blue-500` or `p-4` produce no CSS. A test in `packages/tokens/tailwind.test.ts` checks this.
2. Every utility reads a token custom property, so it follows the active theme and theme zones (FND-003). Color utilities carry the token name, such as `bg-layer-01` and `text-text-primary`. Spacing uses the spacing steps, such as `p-05`. Type uses the type tokens, such as `text-body-01`.
3. Breakpoint variants `md:`, `lg:`, `xlg:` and `max:` use the breakpoint token values, because media queries cannot read custom properties (FND-004).
4. Tailwind is for page layout and product-specific parts. Components come from a component package or from the `dt--` classes in `@balxor/styles`; products do not rebuild a DTrust component with utilities.

## Supporting libraries

Supporting libraries are third-party libraries that DTrust packages use for functions the frameworks do not provide.

| Library | Purpose | Used by |
|---|---|---|
| elkjs | Automatic layout of node and edge graphs for flow and topology diagrams | Service map (CMP-048) and network topology (CMP-049) in `@balxor/react`, since GOV-004 DEC-058. Loaded on demand, so pages without a graph do not download it. License EPL-2.0 or GPL-3.0-or-later, checked on 2026-12-16 (DEC-058). |
| Style Dictionary | Reading the DTCG token source and resolving references during the token build. A build-time tool; it is not shipped in any package. | Token build (ENG-001) |

Rules:

1. A new supporting library needs a decision record in GOV-004 that states the purpose, the license and the alternatives considered.
2. A library used at run time is wrapped by a DTrust component or utility. Products do not need to call it directly for system features.
3. The library is framework-independent, or each framework package wraps the same library version.
4. Its license must allow use in DTrust products. The engineering lead (core) checks the license before the decision record is accepted.

## Dependency rules

1. `@balxor/tokens` depends on nothing.
2. `@balxor/styles` depends only on `@balxor/tokens` and the IBM Plex font packages (`@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`).
3. Component packages depend on `@balxor/styles` and `@balxor/icons`.
4. Extension packages depend on core packages as peer dependencies and never on each other.
5. No core package depends on a Labs or extension package.

## Public API

The public API of a package is everything exported from its entry point, every documented property and event, every CSS custom property and Sass variable in the tokens package, and every class name documented as stable. Anything else is private and can change in any release. REL-001 defines how the public API is versioned.

## Feature flags

Every component package reads feature flags from a flags provider at the application root. Flags are listed in a single flags file with name, description, default value and the major version in which the default changes (REL-001).

## Browser support

Latest versions of Chrome, Edge, Firefox and Safari.

## Usage data

Component packages collect usage telemetry so that the core team can see which components, properties and versions are used, and which are not. The product manager (core) uses the data for the measures in GOV-001 and for deprecation decisions (REL-004).

| Aspect | Rule |
|---|---|
| When it runs | At package installation, only in continuous integration builds of DTrust repositories, and never in pull request builds. It does not run on developer machines or in end-user browsers. |
| What it collects | Repository identifier, commit identifier, package names and versions, component names and the property names used. |
| What it never collects | Property values, user content, personal data, credentials or environment variables. |
| Opt-out | Setting `DTRUST_TELEMETRY_DISABLED=1` in the build environment turns it off. |
| Storage | DTrust-controlled storage only. Raw records are deleted after 13 months, which allows comparison of the same month across two years. Aggregated counts, such as the number of products using each component per version, contain no repository or commit identifiers and are kept without a time limit. |

Telemetry was added by DEC-009 and its retention set by DEC-012 in GOV-004.
