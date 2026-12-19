#!/usr/bin/env node
// Writes the DTrust guidance into a product repository so that coding agents find and follow it (ENG-003).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = JSON.parse(fs.readFileSync(path.join(PKG, 'package.json'), 'utf8')).version;
const BEGIN = '<!-- dtrust-agents:begin -->';
const END = '<!-- dtrust-agents:end -->';
const NOTE = `<!-- Written by @balxor/agents ${VERSION}. Do not edit between these markers. Run \`npx dtrust-agents update\` to refresh. -->`;
const IMPORT = 'Follow the DTrust Design System for every change a user of the product will see:\n\n@.dtrust/DTRUST.md';

const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
// In the DTrust repository the documents are read from docs/; the published package ships a copy in dist/docs.
const docsSource = () => [path.join(PKG, 'dist/docs'), path.join(PKG, '../../docs')].find((d) => fs.existsSync(d));
const rules = () => read(path.join(PKG, 'src/core.md')).trim().replace(/^# /, '## ');

// One entry per file an agent reads. `block` entries are a marked section inside a file the product team
// may also edit; `file` entries are owned by this tool. `ifExists` entries are only written when the file is there.
export function targets() {
  const guidance = read(path.join(PKG, 'dist/DTRUST.md'));
  const skill = read(path.join(PKG, 'dist/SKILL.md'));
  return [
    { id: 'core', file: '.dtrust/DTRUST.md', kind: 'file', content: guidance },
    { id: 'agents', file: 'AGENTS.md', kind: 'block', content: rules() },
    { id: 'claude', file: 'CLAUDE.md', kind: 'block', content: IMPORT },
    { id: 'claude', file: '.claude/skills/dtrust/SKILL.md', kind: 'file', content: skill },
    { id: 'gemini', file: 'GEMINI.md', kind: 'block', content: IMPORT },
    { id: 'copilot', file: '.github/copilot-instructions.md', kind: 'block', content: rules() },
    { id: 'skills', file: '.agents/skills/dtrust/SKILL.md', kind: 'file', content: skill },
    { id: 'skills', file: '.agents/skills/dtrust/agents/openai.yaml', kind: 'file', content: read(path.join(PKG, 'src/openai.yaml')) },
    { id: 'hermes', file: '.hermes.md', kind: 'block', content: rules(), ifExists: true },
  ];
}
// How each tool reaches the shared skill in .agents/skills/dtrust. A copy in a tool's own folder would give that tool the skill twice.
export const SKILL_TOOLS = [
  ['OpenAI Codex', 'no extra step'],
  ['OpenCode', 'no extra step'],
  ['GitHub Copilot', 'no extra step'],
  ['Hermes Agent', 'run `hermes skills trust` once in the repository'],
  ['DeepSeek Harness', 'no extra step'],
  ['CodeWhale', 'run `/trust on --save` once in the repository'],
];
const skillNote = () => `\nThe skill in .agents/skills/dtrust is read by:\n${SKILL_TOOLS.map(([tool, step]) => `  ${tool}: ${step}`).join('\n')}`;

export const TARGET_IDS = ['agents', 'claude', 'gemini', 'copilot', 'skills', 'hermes'];

const blockText = (content, eol) => [BEGIN, NOTE, '', content, '', END].join('\n').replace(/\n/g, eol);
const blockPattern = () => new RegExp(`${BEGIN}[\\s\\S]*?${END}`);

function withBlock(existing, content) {
  if (existing === null) return blockText(content, '\n') + '\n';
  const eol = existing.includes('\r\n') ? '\r\n' : '\n';
  const block = blockText(content, eol);
  if (blockPattern().test(existing)) return existing.replace(blockPattern(), () => block);
  return existing.replace(/\s*$/, '') + eol + eol + block + eol;
}

function listFiles(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? listFiles(full, base) : [path.relative(base, full).split(path.sep).join('/')];
  }).sort();
}

function selected(dir, skip) {
  return targets().filter((t) => !skip.includes(t.id) && (!t.ifExists || fs.existsSync(path.join(dir, t.file))));
}

export function install(dir, { skip = [] } = {}) {
  const written = [];
  for (const t of selected(dir, skip)) {
    const file = path.join(dir, t.file);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
    fs.writeFileSync(file, t.kind === 'block' ? withBlock(existing, t.content) : t.content);
    written.push(t.file);
  }
  const docs = path.join(dir, '.dtrust/docs');
  fs.rmSync(docs, { recursive: true, force: true });
  fs.cpSync(docsSource(), docs, { recursive: true });
  written.push('.dtrust/docs/');
  return written;
}

// Returns the files that differ from what `install` would write. An empty list means the guidance is current.
export function check(dir, { skip = [] } = {}) {
  const stale = [];
  for (const t of selected(dir, skip)) {
    const file = path.join(dir, t.file);
    if (!fs.existsSync(file)) { stale.push(`${t.file} (missing)`); continue; }
    const text = read(file);
    const actual = t.kind === 'block' ? text.match(blockPattern())?.[0] : text;
    if (actual !== (t.kind === 'block' ? blockText(t.content, '\n') : t.content)) stale.push(t.file);
  }
  const source = docsSource();
  const docs = path.join(dir, '.dtrust/docs');
  const expected = listFiles(source);
  const actual = listFiles(docs);
  if (expected.join('\n') !== actual.join('\n') || expected.some((f) => read(path.join(source, f)) !== read(path.join(docs, f)))) {
    stale.push('.dtrust/docs/');
  }
  return stale;
}

export function remove(dir) {
  const removed = [];
  for (const t of targets()) {
    const file = path.join(dir, t.file);
    if (!fs.existsSync(file)) continue;
    if (t.kind === 'block') {
      const text = fs.readFileSync(file, 'utf8');
      if (!blockPattern().test(text)) continue;
      const rest = text.replace(blockPattern(), '').replace(/(\r?\n){3,}/g, '$1$1').trim();
      if (rest) fs.writeFileSync(file, rest + (text.includes('\r\n') ? '\r\n' : '\n'));
      else fs.rmSync(file);
    } else {
      fs.rmSync(path.dirname(t.file) === '.dtrust' ? file : path.dirname(file), { recursive: true, force: true });
    }
    removed.push(t.file);
  }
  fs.rmSync(path.join(dir, '.dtrust'), { recursive: true, force: true });
  return removed;
}

const USAGE = `Usage: dtrust-agents <command> [options]

Commands:
  init             Write the DTrust guidance for coding agents into the repository
  update           Same as init; run it after upgrading @balxor/agents
  check            Exit with code 1 when the written guidance differs from this version
  remove           Remove the guidance and the marked sections
  print [part]     Print rules, guidance or skill to standard output, for tools that take pasted instructions

Options:
  --dir <path>     Repository root (default: current directory)
  --skip <ids>     Comma-separated targets to leave out: ${TARGET_IDS.join(', ')}`;

function main(argv) {
  const [command, ...rest] = argv;
  const option = (name) => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : undefined; };
  const dir = path.resolve(option('--dir') ?? process.cwd());
  const skip = (option('--skip') ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const unknown = skip.filter((s) => !TARGET_IDS.includes(s));
  if (unknown.length) { console.error(`Unknown target: ${unknown.join(', ')}\n\n${USAGE}`); return 2; }
  switch (command) {
    case 'init':
    case 'update':
      console.log(`@balxor/agents ${VERSION} wrote:\n${install(dir, { skip }).map((f) => `  ${f}`).join('\n')}${skip.includes('skills') ? '' : `\n${skillNote()}`}`);
      return 0;
    case 'check': {
      const stale = check(dir, { skip });
      if (!stale.length) { console.log(`The DTrust guidance matches @balxor/agents ${VERSION}.`); return 0; }
      console.error(`The DTrust guidance differs from @balxor/agents ${VERSION}:\n${stale.map((f) => `  ${f}`).join('\n')}\nRun npx dtrust-agents update and commit the result.`);
      return 1;
    }
    case 'remove':
      console.log(`Removed:\n${remove(dir).map((f) => `  ${f}`).join('\n') || '  nothing'}`);
      return 0;
    case 'print': {
      const part = rest.find((a) => !a.startsWith('--')) ?? 'guidance';
      const text = { rules: rules(), guidance: read(path.join(PKG, 'dist/DTRUST.md')), skill: read(path.join(PKG, 'dist/SKILL.md')) }[part];
      if (!text) { console.error(`Unknown part: ${part}. Use rules, guidance or skill.`); return 2; }
      process.stdout.write(text.endsWith('\n') ? text : text + '\n');
      return 0;
    }
    default:
      console.log(USAGE);
      return command && command !== 'help' && command !== '--help' ? 2 : 0;
  }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
