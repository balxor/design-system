// Builds the coding agent guidance in packages/agents/dist from packages/agents/src, the documents in docs/
// and the exports of @balxor/react (ENG-003). `--check` fails when the committed outputs differ from a fresh
// build. `--docs` also copies docs/ into dist/docs, which the package ships but the repository does not commit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PKG = path.join(ROOT, 'packages/agents');
const DOCS = path.join(ROOT, 'docs');
const DIST = path.join(PKG, 'dist');
const ENTRY_POINTS = [
  ['@balxor/react', 'packages/react/src/index.ts'],
  ['@balxor/react/labs', 'packages/react/src/labs.ts'],
];
const AREAS = {
  '00-system': 'System',
  '01-governance': 'Governance',
  '02-contribution': 'Contribution',
  '03-foundations': 'Foundations',
  '04-quality': 'Quality',
  '05-engineering': 'Engineering',
  '06-release': 'Release',
  '07-documentation': 'Documentation',
  '08-reference': 'Reference',
  '09-patterns': 'Patterns',
  '10-components': 'Components',
};

const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

export function loadDocuments() {
  const documents = new Map();
  for (const area of fs.readdirSync(DOCS).sort()) {
    const dir = path.join(DOCS, area);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
      const head = read(path.join(dir, file)).match(/^---\n([\s\S]*?)\n---/);
      if (!head) throw new Error(`docs/${area}/${file} has no front matter`);
      const field = (name) => head[1].match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim();
      documents.set(field('id'), { id: field('id'), title: field('title'), status: field('status'), area, file: `${area}/${file}` });
    }
  }
  return documents;
}

// Lifecycle status of each component, from the inventory table in CMP-001.
function loadStatuses(documents) {
  const statuses = new Map();
  for (const line of read(path.join(DOCS, documents.get('CMP-001').file)).split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    const id = cells[1]?.match(/^\[(CMP-\d{3})\]/)?.[1];
    if (id) statuses.set(id, cells[6]);
  }
  return statuses;
}

// Each export line of an entry point names its specifications in a trailing comment.
function loadExports(documents) {
  const rows = [];
  for (const [entry, file] of ENTRY_POINTS) {
    for (const line of read(path.join(ROOT, file)).split('\n')) {
      const m = line.match(/^export \{([^}]*)\} from '[^']+';\s*\/\/\s*(.+)$/);
      if (!m) continue;
      const names = m[1].split(',').map((s) => s.trim()).filter((s) => s && !s.startsWith('type '))
        .map((s) => s.split(/\s+as\s+/).pop());
      const ids = m[2].match(/CMP-\d{3}/g) ?? [];
      if (ids.length === 0) throw new Error(`${file}: an export line names no specification: ${line}`);
      for (const id of ids) if (!documents.has(id)) throw new Error(`${file}: ${id} is not a document in docs/`);
      if (names.length) rows.push({ entry, ids, note: m[2], names });
    }
  }
  return rows;
}

function componentTable(documents, statuses, rows) {
  const out = ['| Specification | Status | Import from | Exports |', '|---|---|---|---|'];
  for (const row of rows) {
    const spec = row.note.replace(/CMP-\d{3}/g, (id) => `${id} ${documents.get(id).title}`);
    // An entry point for Labs holds variants that are not in Preview yet, also when their component is.
    const status = row.entry.endsWith('/labs') ? 'Preview candidate' : [...new Set(row.ids.map((id) => statuses.get(id) ?? 'Not in CMP-001'))].join(', ');
    out.push(`| ${spec} | ${status} | \`${row.entry}\` | ${row.names.map((n) => `\`${n}\``).join(', ')} |`);
  }
  return out.join('\n');
}

function documentTable(documents) {
  const out = [];
  for (const [area, label] of Object.entries(AREAS)) {
    const docs = [...documents.values()].filter((d) => d.area === area && d.status !== 'deprecated');
    if (!docs.length) continue;
    out.push(`### ${label}`, '', '| ID | Title | File |', '|---|---|---|');
    for (const d of docs) out.push(`| ${d.id} | ${d.title}${d.status === 'approved' ? '' : ` (${d.status})`} | \`.dtrust/docs/${d.file}\` |`);
    out.push('');
  }
  return out.join('\n').trimEnd();
}

// Every document identifier in the hand-written guidance must exist, so that a renamed or retired document
// breaks the build instead of leaving agents with a dead reference.
function checkReferences(documents, sources) {
  for (const [name, text] of Object.entries(sources)) {
    for (const id of text.match(/\b[A-Z]{2,3}-\d{3}\b/g) ?? []) {
      if (!documents.has(id)) throw new Error(`packages/agents/src/${name} names ${id}, which is not a document in docs/`);
    }
  }
}

export function build() {
  const version = JSON.parse(read(path.join(PKG, 'package.json'))).version;
  const documents = loadDocuments();
  const sources = Object.fromEntries(['core.md', 'workflow.md', 'guidance.md', 'skill.md'].map((f) => [f, read(path.join(PKG, 'src', f))]));
  checkReferences(documents, sources);
  const fill = (text) => text
    .replace('{{CORE}}', sources['core.md'].trim())
    .replace('{{WORKFLOW}}', sources['workflow.md'].trim())
    .replace('{{COMPONENTS}}', componentTable(documents, loadStatuses(documents), loadExports(documents)))
    .replace('{{DOCUMENTS}}', documentTable(documents));
  const header = `<!-- Generated by @balxor/agents ${version}. Do not edit. Run \`npx dtrust-agents update\` to refresh. -->\n\n`;
  const skill = sources['skill.md'].replace(/^(---\n[\s\S]*?\n---\n)/, `$1\n${header.trim()}\n`);
  return {
    'DTRUST.md': header + fill(sources['guidance.md']).trim() + '\n',
    'SKILL.md': fill(skill).trim() + '\n',
  };
}

function copyDocs() {
  const target = path.join(DIST, 'docs');
  fs.rmSync(target, { recursive: true, force: true });
  fs.cpSync(DOCS, target, { recursive: true });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const outputs = build();
  if (process.argv.includes('--check')) {
    const stale = Object.entries(outputs).filter(([f, text]) => !fs.existsSync(path.join(DIST, f)) || read(path.join(DIST, f)) !== text);
    if (stale.length) {
      console.error(`Out of date: ${stale.map(([f]) => `packages/agents/dist/${f}`).join(', ')}. Run npm run agents:build and commit the result.`);
      process.exit(1);
    }
    console.log('packages/agents/dist is current.');
  } else {
    fs.mkdirSync(DIST, { recursive: true });
    for (const [f, text] of Object.entries(outputs)) fs.writeFileSync(path.join(DIST, f), text);
    if (process.argv.includes('--docs')) copyDocs();
    console.log(`Wrote ${Object.keys(outputs).map((f) => `packages/agents/dist/${f}`).join(', ')}${process.argv.includes('--docs') ? ' and dist/docs' : ''}.`);
  }
}
