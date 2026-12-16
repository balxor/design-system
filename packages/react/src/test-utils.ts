import axe from 'axe-core';
import { expect } from 'vitest';

/**
 * Runs axe-core on a rendered container and fails on any violation.
 * Color contrast is not checked here: jsdom does not compute styles. The token check covers contrast for
 * every documented pairing in every theme (FND-002, QA-002).
 */
export async function expectNoAxeViolations(container: Element) {
  const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  const messages = result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`);
  expect(messages).toEqual([]);
}
