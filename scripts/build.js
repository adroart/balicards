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

// How far each card is built: which writing sections hold real text, not the template or "To be written."
const PLACEHOLDER = /^(to be written\.?|none yet\.?|one sentence that captures the card\.?|what this is in balinese life and tradition\..*|the reflection or message when this card is drawn\..*|where this knowledge comes from:.*)$/i;
const BUILD_PARTS = ['Essence', 'Meaning', 'Guidance', 'Cultural notes and sources'];
for (const c of cards) {
  c.built = BUILD_PARTS.filter(t => { const sec = c.sections.find(x => x.title === t); return sec && sec.text && !PLACEHOLDER.test(sec.text.trim()); });
}

// Picks: plan/votes.csv, one row per person per card. votes 2 = keep, 1 = maybe, 0 = drop. The latest row wins.
const cardIds = new Set(cards.map(c => c.id));
const picks = {};
parseCsv('plan/votes.csv').forEach((v, n) => {
  if (!cardIds.has(v.card)) errors.push(`plan/votes.csv: row ${n + 2} names card "${v.card}", which has no file in cards/`);
  if (!['0', '1', '2'].includes(v.votes)) errors.push(`plan/votes.csv: row ${n + 2} has votes "${v.votes}", expected 2 (keep), 1 (maybe) or 0 (drop)`);
  if (!v.voter) errors.push(`plan/votes.csv: row ${n + 2} has no voter`);
  (picks[v.card] = picks[v.card] || {})[v.voter] = Number(v.votes);
});
for (const c of cards) c.picks = picks[c.id] || {};

// Sources: sources/sources.csv indexes the documents kept in Drive.
const CAN_QUOTE = ['yes', 'paraphrase', 'no'];
const sources = fs.existsSync(path.join(root, 'sources/sources.csv')) ? parseCsv('sources/sources.csv') : [];
sources.forEach((s, n) => {
  s.cards = (s.cards || '').split(/[\s;]+/).filter(Boolean);
  if (s.theme && !themeIds.has(s.theme)) errors.push(`sources/sources.csv: row ${n + 2} has theme "${s.theme}", which is not listed in cards/_THEMES.md`);
  if (s.can_quote && !CAN_QUOTE.includes(s.can_quote)) errors.push(`sources/sources.csv: row ${n + 2} has can_quote "${s.can_quote}", expected ${CAN_QUOTE.join(', ')}`);
  for (const id of s.cards) if (!cardIds.has(id)) errors.push(`sources/sources.csv: row ${n + 2} names card "${id}", which has no file in cards/`);
});

const data = {
  built: new Date().toISOString(),
  repo: process.env.GITHUB_REPOSITORY || 'adroart/balicards',
  targetCards: 64,
  buildParts: BUILD_PARTS,
  sources,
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
console.log(`OK: ${cards.length} cards, ${Object.keys(picks).length} cards picked, ${sources.length} sources, ${data.artists.length} artists, ${data.tasks.length} tasks, ${data.stores.length} stores, ${data.budget.length} budget lines.`);
