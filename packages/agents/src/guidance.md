{{CORE}}

## Set up a product

The packages are in the npm registry of GitHub Packages (ENG-002). Check that the repository has an `.npmrc` file with these lines, and that the environment variable `GITHUB_PACKAGES_TOKEN` holds a GitHub token with the scope `read:packages`. Never write the token into a file. When the variable is missing, ask the team for it:

```
@balxor:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

Install the packages:

```
npm install @balxor/react @balxor/styles @balxor/icons @balxor/tokens
```

Import the styles once, in the entry file of the application. They include the fonts and the token custom properties:

```tsx
import '@balxor/styles';
```

Products built with Tailwind CSS v4 add the DTrust theme. It replaces the Tailwind defaults, so only utilities named after DTrust tokens exist, such as `bg-layer-01`, `text-text-primary`, `p-05` and `text-body-01` (ENG-002):

```css
@import "tailwindcss";
@import "@balxor/tokens/css";
@import "@balxor/tokens/tailwind";
```

DTrust has four themes: `white`, `g10`, `g90` and `g100`. White applies when no theme is set. The attribute `data-dt-theme="g100"` on an element sets the theme for that element and everything inside it. A product chooses one light theme and one dark theme (FND-003).

## Build a screen

{{WORKFLOW}}

## When DTrust does not cover the need

- Do not copy components from another design system and do not add a component library.
- Build the part from tokens, and say in your reply which component or variant is missing, so that the team can file a request through the intake in GOV-003.
- Use components from `@balxor/react/labs` only when the product team has accepted the risk (CON-004).
- An exception to a purpose gate or quality lock rule in QA-003 needs a written reason in the design specification. A hard gate rule has no exceptions.

## Components

The table lists every component that `@balxor/react` exports, with its specification and lifecycle status (CMP-001). Preview exports carry the `preview_` prefix; import them under the plain name.

{{COMPONENTS}}

## Documents

The DTrust documents are in `.dtrust/docs/`. Read the specification of a component before using it, and the foundation, pattern and quality documents that apply to the change.

{{DOCUMENTS}}
