// Builds the publishable packages into release/<package> (REL-002). In the repository the packages point at their
// source, so Storybook, the tests and the pilot read it directly. Products need compiled JavaScript with type
// declarations, so @balxor/react and @balxor/icons are compiled here and their package.json entry points rewritten.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'release');
const REGISTRY = 'https://npm.pkg.github.com';
const COMPILED = { icons: ['index'], react: ['index', 'labs'] };
export const PACKAGES = ['tokens', 'styles', 'icons', 'react', 'agents']; // Dependencies come before the packages that use them.

async function compile(name, entries, target) {
  const src = path.join(ROOT, 'packages', name, 'src');
  await build({
    configFile: false,
    root: path.join(ROOT, 'packages', name),
    logLevel: 'warn',
    esbuild: { jsx: 'automatic' },
    build: {
      outDir: path.join(target, 'dist'),
      emptyOutDir: true,
      minify: false,
      target: 'es2022',
      lib: { entry: Object.fromEntries(entries.map((e) => [e, path.join(src, `${e}.ts`)])), formats: ['es'] },
      // Every package import stays an import; only the package's own files are bundled.
      rollupOptions: { external: (id) => !id.startsWith('.') && !path.isAbsolute(id) },
    },
  });
  execFileSync(process.execPath, [
    path.join(ROOT, 'node_modules/typescript/bin/tsc'), ...entries.map((e) => path.join(src, `${e}.ts`)),
    '--ignoreConfig', '--declaration', '--emitDeclarationOnly', '--noEmit', 'false', '--outDir', path.join(target, 'dist'), '--rootDir', src,
    '--target', 'ES2022', '--module', 'ESNext', '--moduleResolution', 'Bundler', '--jsx', 'react-jsx', '--strict', '--skipLibCheck',
    '--lib', 'ES2022,DOM,DOM.Iterable', '--types', 'node',
  ], { stdio: 'inherit', cwd: ROOT });
  // Node-style module resolution needs the file extension in relative imports.
  for (const f of fs.readdirSync(path.join(target, 'dist')).filter((n) => n.endsWith('.d.ts'))) {
    const file = path.join(target, 'dist', f);
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/(from\s+|import\()(['"])(\.\/[\w-]+)\2/g, '$1$2$3.js$2'));
  }
}

async function stage(name) {
  const source = path.join(ROOT, 'packages', name);
  const target = path.join(OUT, name);
  const manifest = JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8'));
  fs.mkdirSync(target, { recursive: true });
  if (COMPILED[name]) {
    await compile(name, COMPILED[name], target);
    manifest.files = ['dist'];
    manifest.exports = Object.fromEntries(COMPILED[name].map((e) => [e === 'index' ? '.' : `./${e}`, { types: `./dist/${e}.d.ts`, default: `./dist/${e}.js` }]));
    manifest.sideEffects = false;
  } else {
    if (name === 'agents') execFileSync(process.execPath, [path.join(ROOT, 'scripts/agents/build.mjs'), '--docs'], { stdio: 'inherit', cwd: ROOT });
    for (const f of manifest.files) fs.cpSync(path.join(source, f), path.join(target, f), { recursive: true });
  }
  delete manifest.scripts;
  manifest.publishConfig = { registry: REGISTRY };
  fs.writeFileSync(path.join(target, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  fs.writeFileSync(path.join(target, 'README.md'), `# ${manifest.name}\n\n${manifest.description}\n\nInstall steps and documentation: https://github.com/balxor/design-system#install-the-packages\n`);
  return manifest;
}

fs.rmSync(OUT, { recursive: true, force: true });
const manifests = [];
for (const name of PACKAGES) manifests.push(await stage(name));
const versions = new Set(manifests.map((m) => m.version));
if (versions.size > 1) throw new Error(`The packages are released together and need one version (REL-002): ${manifests.map((m) => `${m.name} ${m.version}`).join(', ')}`);
console.log(`Staged ${manifests.map((m) => m.name).join(', ')} at ${[...versions][0]} in release/.`);
