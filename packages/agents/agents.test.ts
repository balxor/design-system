// @vitest-environment node
// The agent guidance is current, names every component export, and installs into a product repository
// without touching the product team's own text (ENG-003).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
// @ts-expect-error The build script and the command line tool are plain JavaScript.
import { build } from '../../scripts/agents/build.mjs';
// @ts-expect-error The build script and the command line tool are plain JavaScript.
import { install, check, remove, SKILL_TOOLS } from './bin/dtrust-agents.mjs';

const dist = (f: string) => fs.readFileSync(path.join('packages/agents/dist', f), 'utf8').replace(/\r\n/g, '\n');
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'dtrust-agents-'));
const readIn = (dir: string, f: string) => fs.readFileSync(path.join(dir, f), 'utf8');

test('the committed guidance matches a fresh build', () => {
  const outputs = build();
  expect(dist('DTRUST.md')).toBe(outputs['DTRUST.md']);
  expect(dist('SKILL.md')).toBe(outputs['SKILL.md']);
});

test('the component index names every runtime export of @balxor/react', () => {
  const source = fs.readFileSync('packages/react/src/index.ts', 'utf8');
  const names = [...source.matchAll(/export \{([^}]*)\}/g)].flatMap((m) => m[1].split(','))
    .map((s) => s.trim()).filter((s) => s && !s.startsWith('type ')).map((s) => s.split(/\s+as\s+/).pop()!);
  expect(names.length).toBeGreaterThan(0);
  for (const name of names) expect(dist('DTRUST.md')).toContain(`\`${name}\``);
});

test('the skill has the name and description that agent tools read', () => {
  expect(dist('SKILL.md')).toMatch(/^---\nname: dtrust\ndescription: .+\n---\n/);
});

test('install writes every target and keeps the product team text', () => {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, 'AGENTS.md'), '# Product\n\nRun npm test before you commit.\n');
  install(dir);
  for (const f of ['.dtrust/DTRUST.md', 'CLAUDE.md', 'GEMINI.md', '.github/copilot-instructions.md', '.claude/skills/dtrust/SKILL.md', '.agents/skills/dtrust/SKILL.md', '.agents/skills/dtrust/agents/openai.yaml', '.dtrust/docs/10-components/CMP-002-button.md']) {
    expect(fs.existsSync(path.join(dir, f))).toBe(true);
  }
  const agents = readIn(dir, 'AGENTS.md');
  expect(agents.startsWith('# Product\n\nRun npm test before you commit.\n')).toBe(true);
  expect(agents).toContain('## DTrust Design System');
  expect(readIn(dir, 'CLAUDE.md')).toContain('@.dtrust/DTRUST.md');
  expect(readIn(dir, 'GEMINI.md')).toContain('@.dtrust/DTRUST.md');
  expect(fs.existsSync(path.join(dir, '.hermes.md'))).toBe(false);
  expect(check(dir)).toEqual([]);
});

test('the shared skill is written once and the guidance document names every tool that reads it', () => {
  const dir = tmp();
  install(dir);
  for (const own of ['.codex', '.opencode', '.github/skills', '.hermes', '.dsh', '.codewhale']) {
    expect(fs.existsSync(path.join(dir, own))).toBe(false);
  }
  expect(readIn(dir, '.agents/skills/dtrust/agents/openai.yaml')).toContain('$dtrust');
  const doc = fs.readFileSync('docs/05-engineering/ENG-003-coding-agent-guidance.md', 'utf8');
  for (const [tool] of SKILL_TOOLS) expect(doc).toContain(`| ${tool} |`);
});

test('a second install changes nothing', () => {
  const dir = tmp();
  install(dir);
  const before = readIn(dir, 'AGENTS.md');
  install(dir);
  expect(readIn(dir, 'AGENTS.md')).toBe(before);
  expect(before.match(/dtrust-agents:begin/g)).toHaveLength(1);
});

test('check reports an edited section, a missing file and a changed document', () => {
  const dir = tmp();
  install(dir);
  fs.writeFileSync(path.join(dir, 'AGENTS.md'), readIn(dir, 'AGENTS.md').replace('Use the components', 'Use any components'));
  fs.rmSync(path.join(dir, 'GEMINI.md'));
  fs.appendFileSync(path.join(dir, '.dtrust/docs/10-components/CMP-002-button.md'), 'Local edit.\n');
  expect(check(dir)).toEqual(['AGENTS.md', 'GEMINI.md (missing)', '.dtrust/docs/']);
});

test('the Hermes file gets a section only when the product already has one', () => {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, '.hermes.md'), 'Product notes.\n');
  install(dir);
  expect(readIn(dir, '.hermes.md')).toContain('## DTrust Design System');
});

test('skip leaves out the named targets', () => {
  const dir = tmp();
  install(dir, { skip: ['gemini', 'copilot'] });
  expect(fs.existsSync(path.join(dir, 'GEMINI.md'))).toBe(false);
  expect(fs.existsSync(path.join(dir, '.github/copilot-instructions.md'))).toBe(false);
  expect(check(dir, { skip: ['gemini', 'copilot'] })).toEqual([]);
});

test('remove restores the product team text and deletes the files it wrote', () => {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, 'AGENTS.md'), '# Product\r\n\r\nRun npm test before you commit.\r\n');
  install(dir);
  expect(readIn(dir, 'AGENTS.md')).toContain('\r\n<!-- dtrust-agents:begin -->\r\n');
  remove(dir);
  expect(readIn(dir, 'AGENTS.md')).toBe('# Product\r\n\r\nRun npm test before you commit.\r\n');
  for (const f of ['CLAUDE.md', 'GEMINI.md', '.github/copilot-instructions.md', '.claude/skills/dtrust', '.agents/skills/dtrust', '.dtrust']) {
    expect(fs.existsSync(path.join(dir, f))).toBe(false);
  }
});
