// Installs the packages staged in release/ into an empty product, as a product team would, and checks that it type
// checks, builds and renders (QA-002). Catches files or dependencies that are missing from a package before it is
// published. The product is written to a new folder in the temporary directory of the system and left there.
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'release');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dtrust-product-'));
// Settings that npm passes to its scripts belong to this repository, not to the product.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^npm_/i.test(name)));
const run = (command, cwd = dir) => execSync(command, { cwd, env, stdio: 'pipe', encoding: 'utf8' });
const dev = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).devDependencies;

const PAGE = `import { createRoot } from 'react-dom/client';
import '@balxor/styles';
import { Download } from '@balxor/icons';
import { preview_Button as Button, preview_ServiceMap as ServiceMap, type ButtonProps } from '@balxor/react';
import * as labs from '@balxor/react/labs';
import * as tokens from '@balxor/tokens';

const props: ButtonProps = { kind: 'primary', children: 'Export' };
// @ts-expect-error A kind that does not exist must fail, which shows that the type declarations are read.
const wrong: ButtonProps = { kind: 'no-such-kind', children: 'Export' };
console.log(wrong, labs, tokens, ServiceMap);
createRoot(document.body).render(<><Button {...props} /><Download aria-hidden="true" /></>);
`;

const RENDER = `import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { preview_Button } from '@balxor/react';
console.log(renderToString(h(preview_Button, null, 'Export')));
`;

try {
  const packed = fs.readdirSync(OUT).map((name) => {
    run(`npm pack --pack-destination "${dir}"`, path.join(OUT, name));
    const { name: id, version } = JSON.parse(fs.readFileSync(path.join(OUT, name, 'package.json'), 'utf8'));
    return [id, `file:./${id.slice(1).replace('/', '-')}-${version}.tgz`];
  });
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({
    name: 'product',
    private: true,
    type: 'module',
    dependencies: { ...Object.fromEntries(packed), react: dev.react, 'react-dom': dev['react-dom'] },
    devDependencies: Object.fromEntries(['@types/react', '@types/react-dom', 'typescript', 'vite'].map((n) => [n, dev[n]])),
    // The packages also depend on each other; those dependencies use the staged files instead of the registry.
    overrides: Object.fromEntries(packed.map(([id]) => [id, `$${id}`])),
  }));
  fs.writeFileSync(path.join(dir, 'main.tsx'), PAGE);
  fs.writeFileSync(path.join(dir, 'css.d.ts'), "declare module '@balxor/styles';\n");
  fs.writeFileSync(path.join(dir, 'index.html'), '<!doctype html><script type="module" src="./main.tsx"></script>');
  fs.writeFileSync(path.join(dir, 'render.mjs'), RENDER);
  run('npm install --no-audit --no-fund');
  for (const [module, resolution] of [['ESNext', 'Bundler'], ['NodeNext', 'NodeNext']]) {
    run(`npx tsc main.tsx css.d.ts --noEmit --strict --jsx react-jsx --target ES2022 --lib ES2022,DOM,DOM.Iterable --module ${module} --moduleResolution ${resolution}`);
  }
  run('npx vite build');
  const html = execFileSync(process.execPath, ['render.mjs'], { cwd: dir, encoding: 'utf8' });
  if (!html.includes('dt--')) throw new Error(`Unexpected server output: ${html}`);
  run('npx dtrust-agents init');
  run('npx dtrust-agents check');
  console.log(`The packages install, type check, build and render in an empty product: ${packed.map(([id]) => id).join(', ')}.`);
} catch (error) {
  console.error([error.message, error.stdout, error.stderr].filter(Boolean).join('\n'));
  process.exitCode = 1;
}
