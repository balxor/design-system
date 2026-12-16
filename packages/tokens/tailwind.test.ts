// @vitest-environment node
// The Tailwind theme gives utilities only for DTrust tokens, and each utility reads a token (ENG-002).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { compile } from '@tailwindcss/node';

const base = path.resolve('packages/tokens');
const theme = readFileSync('packages/tokens/dist/tailwind/theme.css', 'utf8');

async function build(candidates: string[]) {
  const compiler = await compile(`@import "tailwindcss/utilities";\n${theme}`, { base, onDependency: () => {} });
  return compiler.build(candidates);
}

test('token utilities resolve to token custom properties', async () => {
  const css = await build(['bg-layer-01', 'text-text-primary', 'border-border-subtle-01', 'p-05', 'gap-03', 'h-control-size-md', 'rounded-sm', 'shadow-01', 'font-sans', 'text-body-01', 'w-side-nav', 'ease-standard-productive']);
  for (const v of ['--dt-layer-01', '--dt-text-primary', '--dt-border-subtle-01', '--dt-spacing-05', '--dt-spacing-03', '--dt-control-size-md', '--dt-radius-sm', '--dt-shadow-01', '--dt-font-family-sans', '--dt-body-01-font-size', '--dt-body-01-line-height', '--dt-width-side-nav', '--dt-easing-standard-productive']) {
    expect(css).toContain(`var(${v})`);
  }
});

test('breakpoint variants use the breakpoint token values', async () => {
  const css = await build(['md:p-05', 'lg:p-05', 'xlg:p-05', 'max:p-05']);
  for (const w of ['42rem', '66rem', '82rem', '99rem']) expect(css).toContain(w);
});

test('Tailwind defaults that bypass the tokens produce nothing', async () => {
  const css = await build(['bg-blue-500', 'text-red-600', 'p-4', 'rounded-lg', 'shadow-md', 'text-xl']);
  expect(css.replace(/\/\*[\s\S]*?\*\//g, '').trim()).toBe('');
});
