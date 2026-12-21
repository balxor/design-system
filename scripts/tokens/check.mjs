// Validates the DTCG token source in tokens/ (QA-002, DOC-003):
//   1. structure: types, names, identical token names in every theme, colors taken from the palette
//   2. contrast pairings in every theme (FND-002, QA-001)
//   3. each token file pins the current version of the foundation document it implements
//   4. the values in the foundation documents match the token source
import fs from 'node:fs';
import path from 'node:path';
import { loadTheme, THEMES } from './build.mjs';

const errors = [];
const notes = [];
const fail = (msg) => errors.push(msg);

const TYPES = new Set(['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'typography', 'shadow']);
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const SOURCE_FILES = [
  'tokens/color/palette.json',
  ...THEMES.map((t) => `tokens/color/themes/${t}.json`),
  'tokens/color/pairings.json',
  'tokens/layout.json',
  'tokens/type.json',
  'tokens/motion.json',
];

const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

// Documents by ID, with version and body.
const docs = {};
for (const dir of fs.readdirSync('docs')) {
  const full = path.join('docs', dir);
  if (!fs.statSync(full).isDirectory()) continue;
  for (const file of fs.readdirSync(full).filter((f) => f.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(full, file), 'utf8');
    const id = text.match(/^id: (\S+)/m)?.[1];
    const version = text.match(/^version: (\S+)/m)?.[1];
    if (id) docs[id] = { version, text, file: path.join(full, file) };
  }
}

// Rows of every markdown table in a document, as arrays of cell text.
const rows = (id) =>
  docs[id].text
    .split('\n')
    .filter((l) => l.startsWith('|') && !/^\|[-| ]+\|$/.test(l))
    .map((l) => l.slice(1, -1).split('|').map((c) => c.trim().replace(/`/g, '')));

// 1. Structure
function walk(node, prefix, out) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const name = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && '$value' in value) out.push({ name, ...value });
    else if (value && typeof value === 'object') walk(value, name, out);
  }
  return out;
}
const sources = Object.fromEntries(SOURCE_FILES.map((f) => [f, readJson(f)]));
for (const [file, json] of Object.entries(sources)) {
  if (file.endsWith('pairings.json')) continue;
  for (const t of walk(json, '', [])) {
    if (!TYPES.has(t.$type)) fail(`${file}: ${t.name} has type ${t.$type}, which is not allowed`);
    for (const part of t.name.split('.')) if (!NAME.test(part)) fail(`${file}: ${t.name} is not a lowercase hyphenated name`);
  }
}
const themeNames = Object.fromEntries(THEMES.map((th) => [th, walk(sources[`tokens/color/themes/${th}.json`], '', []).map((t) => t.name)]));
for (const th of THEMES.slice(1)) {
  const a = new Set(themeNames.white);
  const b = new Set(themeNames[th]);
  for (const n of a) if (!b.has(n)) fail(`theme ${th} does not define ${n}`);
  for (const n of b) if (!a.has(n)) fail(`theme ${th} defines ${n}, which the White theme does not`);
}
for (const th of THEMES) {
  for (const t of walk(sources[`tokens/color/themes/${th}.json`], '', [])) {
    const v = String(t.$value);
    if (!v.startsWith('{') && !v.startsWith('rgba(')) fail(`theme ${th}: ${t.name} uses a raw value ${v}; map it to a palette token (FND-001)`);
  }
}

// Resolve all tokens; Style Dictionary throws on a broken reference.
const resolved = {};
for (const th of THEMES) {
  try {
    resolved[th] = Object.fromEntries((await loadTheme(th)).map((t) => [t.name, t]));
  } catch (e) {
    fail(`theme ${th}: ${e.message.split('\n')[0]}`);
  }
}
if (errors.length) finish();
const base = Object.values(resolved.white).filter((t) => t.tier === 'base');
const tok = (name) => resolved.white[name];

// 2. Contrast pairings
const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const parseColor = (c) => {
  if (c.startsWith('#')) return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const m = c.match(/rgba?\(([^)]+)\)/);
  const [r, g, b, a = 1] = m[1].split(',').map(Number);
  return a === 1 ? [r, g, b] : null;
};
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => channel(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const { pairings, exceptions } = sources['tokens/color/pairings.json'];
for (const th of THEMES) {
  for (const p of pairings) {
    const f = resolved[th][p.foreground];
    const b = resolved[th][p.background];
    if (!f || !b) {
      fail(`pairing ${p.foreground} on ${p.background}: token not found`);
      continue;
    }
    const fc = parseColor(f.$value);
    const bc = parseColor(b.$value);
    if (!fc || !bc) {
      fail(`pairing ${p.foreground} on ${p.background} in ${th}: a translucent color cannot be paired`);
      continue;
    }
    const r = ratio(fc, bc);
    if (r >= p.min) continue;
    const ex = exceptions.find((e) => e.theme === th && e.foreground === p.foreground && e.background === p.background);
    const msg = `${th}: ${p.foreground} on ${p.background} is ${r.toFixed(2)}:1, needs ${p.min}:1`;
    if (ex) notes.push(`${msg} (listed exception: ${ex.reason})`);
    else fail(msg);
  }
}

// 3. Document pins
for (const [file, json] of Object.entries(sources)) {
  const pin = json.$extensions?.dtrust?.document;
  if (!pin) {
    fail(`${file}: no $extensions.dtrust.document pin`);
    continue;
  }
  const [id, version] = pin.split('@');
  if (!docs[id]) fail(`${file}: pins unknown document ${id}`);
  else if (docs[id].version !== version) fail(`${file}: pins ${pin} but ${id} is at ${docs[id].version}; review the change and update the tokens or the pin`);
}

// 4. Documents match the token source
const remToPx = (v) => (String(v).endsWith('rem') ? parseFloat(v) * 16 : parseFloat(v));
const expect = (doc, what, docValue, tokenValue) => {
  if (String(docValue) !== String(tokenValue)) fail(`${doc}: ${what} is ${docValue} in the document and ${tokenValue} in the tokens`);
};
const seen = new Set();

// FND-002 brand and neutral ramps
const ramps = { neutral: 0, purple: 0, gold: 0 };
for (const [name, value] of rows('FND-002')) {
  const m = name.match(/^(neutral|purple|gold)-(\d+)$/);
  if (!m) continue;
  ramps[m[1]] += 1;
  expect('FND-002', name, value.toLowerCase(), resolved.white[`${m[1]}.${m[2]}`]?.$value);
}
for (const [hue, n] of Object.entries(ramps)) if (n !== 10) fail(`FND-002: the ${hue} ramp table has ${n} grades, not 10`);
// FND-003 theme table
const ref = (cell) => (cell === 'white' ? '{white}' : `{${cell.replace(/-(\d+)$/, '.$1')}}`);
for (const r of rows('FND-003')) {
  const th = r[1];
  if (!THEMES.includes(th) || r.length < 7) continue;
  const names = ['background', 'layer-01', 'layer-02', 'layer-03'];
  names.forEach((n, i) => expect('FND-003', `${th} ${n}`, ref(r[3 + i]), resolved[th][n].original.$value));
}
// FND-004 spacing, breakpoints, control sizes, shape
for (const r of rows('FND-004')) {
  const [a, b, c] = r;
  if (/^spacing-\d+$/.test(a)) {
    expect('FND-004', `${a} rem`, b, parseFloat(tok(a)?.$value));
    seen.add(a);
  } else if (['sm', 'md', 'lg', 'xlg', 'max'].includes(a) && /^\d+px$/.test(b) && r.length === 5) {
    expect('FND-004', `breakpoint ${a}`, b, `${remToPx(tok(`breakpoint-${a}`)?.$value)}px`);
    seen.add(`breakpoint-${a}`);
  } else if (['sm', 'md', 'lg'].includes(a) && /^\d+px$/.test(b) && r.length === 3) {
    expect('FND-004', `control size ${a}`, b, `${remToPx(tok(`control-size-${a}`)?.$value)}px`);
    seen.add(`control-size-${a}`);
  } else if (/^(radius|border-width)-/.test(a)) {
    const v = tok(a)?.$value;
    expect('FND-004', a, b === '0' ? '0px' : b, `${remToPx(v)}px`);
    seen.add(a);
  } else if (/^width-/.test(a)) {
    expect('FND-004', a, b, `${remToPx(tok(a)?.$value)}px`);
    seen.add(a);
  } else if (/^shadow-\d+$/.test(a)) {
    if (!tok(a)) fail(`FND-004: ${a} has no token`);
    seen.add(a);
  }
}
// FND-005 type table
for (const [name, set, value] of rows('FND-005')) {
  const t = tok(name);
  if (!t || t.$type !== 'typography' || value === undefined) continue;
  seen.add(name);
  const v = t.$value;
  const size = remToPx(v.fontSize);
  const doc = value.replace(/ at sm$/, '');
  const ls = v.letterSpacing === '0px' ? '0' : v.letterSpacing;
  const [dSize, dLine, dWeight, dLs] = doc.split(' / ');
  // Line heights are unitless in the tokens; the document rounds them to whole pixels.
  const lineOk = Math.abs(Number(dLine) - size * v.lineHeight) < 1;
  expect('FND-005', name, `${dSize} / ${dWeight} / ${dLs}`, `${size} / ${v.fontWeight} / ${ls}`);
  if (!lineOk) fail(`FND-005: ${name} line height is ${dLine}px in the document and ${(size * v.lineHeight).toFixed(2)}px in the tokens`);
  expect('FND-005', `${name} set`, set.toLowerCase(), t.$extensions.dtrust.set);
}
// FND-006 easing and duration tables
for (const r of rows('FND-006')) {
  const [name, a, b] = r;
  if (/^easing-/.test(name)) {
    for (const [variant, docValue] of [['productive', a], ['expressive', b]]) {
      const t = tok(`${name}-${variant}`);
      expect('FND-006', `${name}-${variant}`, docValue.replace(/ /g, ''), t ? `cubic-bezier(${t.$value.join(',')})` : 'missing');
      seen.add(`${name}-${variant}`);
    }
  } else if (/^duration-/.test(name)) {
    expect('FND-006', name, a, tok(name)?.$value);
    seen.add(name);
  }
}
// Every documented token category is listed in its document.
for (const t of base) {
  if (/^(font-family|font-weight)-/.test(t.name)) continue;
  if (!seen.has(t.name)) fail(`${t.name} is in the token source but not in its foundation document`);
}

// 5. Component tokens and component specifications (CMP-001)
const COMPONENTS = 'tokens/components';
const componentFiles = fs.readdirSync(COMPONENTS).filter((f) => f.endsWith('.json')).sort();
const specs = Object.entries(docs).filter(([id]) => id.startsWith('CMP-') && id !== 'CMP-001');
const section = (text, heading) => (text.split(`\n## ${heading}\n`)[1] ?? '').split('\n## ')[0];
const tableRows = (text) => text.split('\n').filter((l) => l.startsWith('| ') && !/^\|[-| ]+\|$/.test(l)).slice(1).map((l) => l.slice(1, -1).split('|').map((c) => c.trim()));
const named = (cell) => [...cell.matchAll(/`([a-z0-9<>-]+)`/g)].map((m) => m[1]);
const matches = (pattern, name) => new RegExp(`^${pattern.replace(/<[a-z]+>/g, '[a-z0-9-]+')}$`).test(name);

for (const file of componentFiles) {
  const json = readJson(path.join(COMPONENTS, file));
  const prefix = file.replace(/\.json$/, '');
  const pin = json.$extensions?.dtrust?.document;
  const [id, version] = (pin ?? '').split('@');
  if (!pin) fail(`${COMPONENTS}/${file}: no $extensions.dtrust.document pin`);
  else if (!docs[id]) fail(`${COMPONENTS}/${file}: pins unknown document ${id}`);
  else if (docs[id].version !== version) fail(`${COMPONENTS}/${file}: pins ${pin} but ${id} is at ${docs[id].version}; review the change and update the tokens or the pin`);
  const names = Object.fromEntries(THEMES.map((th) => [th, Object.keys(json[th] ?? {}).sort().join(' ')]));
  for (const th of THEMES) {
    if (!json[th]) fail(`${COMPONENTS}/${file}: no group for theme ${th}`);
    else if (names[th] !== names.white) fail(`${COMPONENTS}/${file}: theme ${th} has different token names from white`);
    for (const [name, t] of Object.entries(json[th] ?? {})) {
      if (!name.startsWith(`${prefix}-`) || !NAME.test(name)) fail(`${COMPONENTS}/${file}: ${name} must be kebab case and start with ${prefix}-`);
      if (t.$type !== 'color') fail(`${COMPONENTS}/${file}: ${name} must be a color`);
      if (!/^\{[a-z0-9.-]+\}$|^rgba\(/.test(t.$value)) fail(`${COMPONENTS}/${file}: ${th} ${name} must be a palette reference or rgba`);
    }
  }
  if (docs[id]) {
    const inSpec = section(docs[id].text, 'Tokens');
    const patterns = tableRows(inSpec).flatMap((r) => named(r[1] ?? ''));
    for (const name of Object.keys(json.white ?? {})) {
      if (!patterns.some((p) => matches(p, name))) fail(`${name} is in ${COMPONENTS}/${file} but not in the Tokens section of ${id}`);
    }
  }
}

const allNames = Object.keys(resolved.white);
const controlPx = Object.fromEntries(['sm', 'md', 'lg'].map((k) => [k, remToPx(tok(`control-size-${k}`).$value)]));
for (const [id, d] of specs) {
  const tokenRows = tableRows(section(d.text, 'Tokens'));
  if (!tokenRows.length) fail(`${id}: no Tokens table`);
  for (const p of tokenRows.flatMap((r) => named(r[1] ?? ''))) {
    if (!allNames.some((n) => matches(p, n))) fail(`${id}: names token ${p}, which is not in the token source`);
  }
  for (const r of tableRows(section(d.text, 'Sizes'))) {
    const t = named(r[2] ?? '')[0];
    if (!t?.startsWith('control-size-')) continue;
    const key = t.replace('control-size-', '');
    if (parseFloat(r[1]) !== controlPx[key]) fail(`${id}: size ${r[0]} is ${r[1]} but ${t} is ${controlPx[key]}px`);
  }
}

const inventory = docs['CMP-001']?.text ?? '';
if (!inventory) fail('CMP-001 component inventory is missing');
const listed = new Set([...section(inventory, 'Inventory').matchAll(/\[(CMP-\d{3})\]/g)].map((m) => m[1]));
for (const [id] of specs) if (!listed.has(id)) fail(`${id} is not listed in the CMP-001 inventory`);
for (const id of listed) if (!docs[id]) fail(`CMP-001 lists ${id}, which does not exist`);

finish();

function finish() {
  for (const n of notes) console.log(`NOTE: ${n}`);
  for (const e of errors) console.log(`ERROR: ${e}`);
  if (errors.length) {
    console.log(`${errors.length} problem(s) found.`);
    process.exit(1);
  }
  console.log(`Tokens valid: ${SOURCE_FILES.length} source files, ${componentFiles.length} component token files, ${THEMES.length} themes, ${pairings.length} pairings per theme, ${specs.length} component specifications, documents in sync.`);
  process.exit(0);
}
