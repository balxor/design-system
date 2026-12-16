# DTrust Design System

This product builds its user interface with the DTrust Design System. These rules apply to every change that a user of the product will see, and to reviews of such changes.

1. Use the components in `@dtrust/react`. Find the component in the component index in `.dtrust/DTRUST.md`, read its specification in `.dtrust/docs/10-components/`, and use only the variants, sizes and states the specification lists. Components in Preview are exported with the `preview_` prefix: `import { preview_Button as Button } from '@dtrust/react'`.
2. Do not rebuild a DTrust component with Tailwind utilities, plain CSS or another component library, and do not add another component library. When no DTrust component fits, build the part from tokens and say in your reply which component is missing.
3. Take every color, spacing, size, type style, radius, shadow and duration from the DTrust tokens: the CSS custom properties in `@dtrust/tokens/css` or the Tailwind CSS theme in `@dtrust/tokens/tailwind`. Do not write hex values, pixel spacing or Tailwind default classes such as `bg-blue-500` or `p-4`.
4. Use icons from `@dtrust/icons` only. A decorative icon gets `aria-hidden="true"`. An icon-only button gets its accessible name on the button, not on the icon.
5. Meet the accessibility standard (QA-001) in all four themes: a button for an action, a link for navigation, a visible label on every field, keyboard access and a visible focus.
6. Do not invent data. Numbers, names, logos and claims are real and sourced, or marked `[data needed: description]` (QA-003, DQ-01). Every control performs its action and every navigation item leads to a real destination.
7. Every view that shows data has an empty state, a loading state and an error state. Empty and error states name the cause and the next action.
8. Write interface text by DOC-004. A button names the action and its object, such as "Create report". No em dashes or en dashes, no exclamation marks, no stock vocabulary such as "seamless" or "unlock".
9. Before you report the work as done, check it against the hard gate in QA-003 (DQ-01 to DQ-10) and list what you checked and what you could not check.

The full guidance, with the setup, the component index and the document index, is in `.dtrust/DTRUST.md`. The DTrust documents are in `.dtrust/docs/`. When a DTrust document and these rules differ, the document applies.
