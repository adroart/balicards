#!/usr/bin/env node
// Reads the project folders and writes website/data.json for the visual hub.
// No dependencies. Run with: node scripts/build.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const errors = [];

const CARD_STATUSES = ['brainstorm', 'shortlisted', 'writing', 'review', 'final', 'parked'];

function parseMarkdown(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) { errors.push(`${path.relative(root, file)}: missing the --- header block`); return null; }
  const meta = {};
  for (const line of m[1].split('\n')) {
    if (!line.trim()) continue;
    const i = line.indexOf(':');
    if (i < 0) { errors.push(`${path.relative(root, file)}: cannot read header line "${line}"`); continue; }
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const sections = [];
  let current = null;
  for (const line of m[2].split('\n')) {
    const h = line.match(/^##\s+(.*)$/);
    if (h) { current = { title: h[1].trim(), text: '' }; sections.push(current); }
    else if (current) current.text += line + '\n';
  }
  for (const s of sections) s.text = s.text.trim();
  return { meta, sections };
}

function readFolder(dir) {
  const full = path.join(root, dir);
  return fs.readdirSync(full)
    .filter(f => f.endsWith('.md') && !f.startsWith('_') && f !== 'README.md')
    .sort()
    .map(f => {
      const parsed = parseMarkdown(path.join(full, f));
      return parsed && { id: f.replace(/\.md$/, ''), ...parsed.meta, sections: parsed.sections };
    })
    .filter(Boolean);
}

function parseCsv(file) {
  const text = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows.filter(r => r.some(v => v.trim()));
  if (!header) { errors.push(`${file}: the header row is missing`); return []; }
  return body.map((r, n) => {
    if (r.length !== header.length) errors.push(`${file}: row ${n + 2} has ${r.length} columns, expected ${header.length}`);
    return Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] || '').trim()]));
  });
}

const themes = [...fs.readFileSync(path.join(root, 'cards/_THEMES.md'), 'utf8').matchAll(/^\| `([^`]+)` \| (.*?) \|$/gm)]
  .map(m => ({ id: m[1], covers: m[2] }));
const themeIds = new Set(themes.map(t => t.id));

const cards = readFolder('cards');
for (const c of cards) {
  if (!c.name) errors.push(`cards/${c.id}.md: name is missing`);
  if (!CARD_STATUSES.includes(c.status)) errors.push(`cards/${c.id}.md: status "${c.status}" is not one of ${CARD_STATUSES.join(', ')}`);
  if (!themeIds.has(c.theme)) errors.push(`cards/${c.id}.md: theme "${c.theme}" is not listed in cards/_THEMES.md`);
  if (c.status === 'final' && c.advisor_review !== 'approved') errors.push(`cards/${c.id}.md: a final card needs advisor_review: approved`);
}

const data = {
  built: new Date().toISOString(),
  targetCards: 64,
  themes,
  cards,
  artists: readFolder('artists'),
  tasks: parseCsv('plan/tasks.csv'),
  stores: parseCsv('stores/stores.csv'),
  budget: parseCsv('budget/budget.csv'),
};

if (errors.length) {
  console.error('Problems found:\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
fs.writeFileSync(path.join(root, 'website/data.json'), JSON.stringify(data));
console.log(`OK: ${cards.length} cards, ${data.artists.length} artists, ${data.tasks.length} tasks, ${data.stores.length} stores, ${data.budget.length} budget lines.`);
