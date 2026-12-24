// Makes a print proof at real size: four cards to an A4 sheet, with 3 mm bleed and trim marks.
//
//   node scripts/build-proofs.js barong rangda canang-sari     chosen cards
//   node scripts/build-proofs.js                               every card that is not parked
//
// Pictures: put <card-id>.jpg or .png in a folder and set ART=/path/to/folder. Without one, the
// theme emblem fills the space. Open printing/proofs.html in a browser and print at 100 percent.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { front, back } = require('./card-design.js');

const root = path.join(__dirname, '..');
const MM = 96 / 25.4;

function readCard(id) {
  const src = fs.readFileSync(path.join(root, 'cards', `${id}.md`), 'utf8');
  const key = (k) => (src.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm')) || [])[1]?.trim() || '';
  const essence = (src.split(/^## Essence\s*$/m)[1] || '').split(/^## /m)[0].trim();
  return { id, name: key('name'), theme: key('theme'), status: key('status'), artist: key('artist'), essence };
}

function picture(id) {
  if (!process.env.ART) return null;
  const file = ['.jpg', '.png'].map((e) => path.resolve(process.env.ART, id + e)).find((f) => fs.existsSync(f));
  return file ? pathToFileURL(file).href : null;
}

function marks() {
  const line = (x, y, w, h) => `<i style="position: absolute; background: #000; left: ${x}mm; top: ${y}mm; width: ${w}mm; height: ${h}mm"></i>`;
  let out = '';
  for (const x of [3, 73]) out += line(x, -5, 0.1, 4) + line(x, 127, 0.1, 4);
  for (const y of [3, 123]) out += line(-5, y, 4, 0.1) + line(77, y, 4, 0.1);
  return out;
}

const asked = process.argv.slice(2);
const ids = asked.length ? asked : fs.readdirSync(path.join(root, 'cards')).filter((f) => /^[a-z].*\.md$/.test(f)).map((f) => f.slice(0, -3)).sort();
const cards = ids.map(readCard).filter((c) => asked.length || c.status !== 'parked');
const faces = cards.map((c, i) => front({ ...c, number: i + 1 }, { u: MM, bleed: true, image: picture(c.id) }));
faces.push(...Array(4 - (faces.length % 4 || 4)).fill(''), ...Array(4).fill(back({ u: MM, bleed: true })));

let sheets = '';
for (let i = 0; i < faces.length; i += 4) {
  sheets += `<section>${faces.slice(i, i + 4).map((f, n) => f && `<div style="position: absolute; left: ${n % 2 ? 113 : 21}mm; top: ${n > 1 ? 157 : 14}mm">${marks()}${f}</div>`).join('')}</section>`;
}
fs.writeFileSync(path.join(root, 'printing', 'proofs.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Card proofs</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Alegreya+Sans:ital@0;1&display=swap">
<style>@page { size: A4; margin: 0 } body { margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact } section { position: relative; width: 210mm; height: 296.9mm; overflow: hidden; break-after: page }</style>
</head><body>${sheets}</body></html>`);
console.log(`${cards.length} cards on ${faces.length / 4} sheets, backs last: printing/proofs.html`);
