// The card design, as code. Every measurement is in millimetres of the printed card.
// front(card, opts) and back(opts) return HTML. See docs/card-design.md for the rules.

const SIZE = { w: 70, h: 120, radius: 3.5, bleed: 3, safe: 3 };
const WINDOW = { x: 5, y: 6, w: 60, h: 76 };      // what the reader sees of the painting
const ART = { x: 2, y: 3, w: 66, h: 82 };         // what the artist supplies, 3 mm hidden on every side
const FONT = { name: "'Young Serif', Georgia, serif", text: "'Alegreya Sans', 'Gill Sans', sans-serif" };
const INK = '#1d1512', LIME = '#fffdf8';

// frame: card colour. ink: text on it. line: carved lines and emblem. night: the shadow version of the frame.
const THEMES = {
  'nawa-sanga':          { label: 'Nawa Sanga',            from: 'All the direction colours',   frame: '#fffdf8', ink: INK,  line: '#1d1512', night: '#1d1512', glow: '#f3d48a' },
  'water':               { label: 'Water',                 from: 'Spring pools',                frame: '#0f6672', ink: LIME, line: '#a5e0dd', night: '#062a31', glow: '#7fd0cf' },
  'calendar':            { label: 'Calendar',              from: 'Night sky',                   frame: '#2f3787', ink: LIME, line: '#c3c8fa', night: '#10133a', glow: '#aab2f7' },
  'ceremony':            { label: 'Ceremony',              from: 'Marigold and temple cloth',   frame: '#eba91c', ink: INK,  line: '#6b3a00', night: '#3b2300', glow: '#f3bd4a' },
  'offerings':           { label: 'Offerings',             from: 'Janur, young coconut leaf',   frame: '#b7c043', ink: INK,  line: '#414a06', night: '#23290a', glow: '#cdd663' },
  'deities-and-spirits': { label: 'Deities and spirits',   from: 'Temple vermilion',            frame: '#bb2d1c', ink: LIME, line: '#ffd08a', night: '#390b07', glow: '#ff9a7d' },
  'nature':              { label: 'Nature',                from: 'Forest and rice leaf',        frame: '#27683f', ink: LIME, line: '#b6e3a6', night: '#0b2817', glow: '#8fd29a' },
  'arts':                { label: 'Arts',                  from: 'Gamelan bronze',              frame: '#8a561c', ink: LIME, line: '#ffdc9c', night: '#301a05', glow: '#e6b067' },
  'philosophy':          { label: 'Philosophy',            from: 'Mangosteen skin',             frame: '#5b2a57', ink: LIME, line: '#eebfe6', night: '#250d24', glow: '#dc9fd3' },
  'daily-life':          { label: 'Daily life',            from: 'Hibiscus by the kitchen door', frame: '#e58aa6', ink: INK, line: '#6f1533', night: '#3c0b1c', glow: '#f3a3bb' },
  'places-and-gates':    { label: 'Places and gates',      from: 'Paras, carved grey stone',    frame: '#a3a29b', ink: INK,  line: '#33322e', night: '#262522', glow: '#c9c8c0' },
  'stories-and-heroes':  { label: 'Stories and heroes',    from: 'Lamp of the shadow play',     frame: '#e2711d', ink: INK,  line: '#4d1c00', night: '#371400', glow: '#ff9d55' },
};

// The nine Nawa Sanga cards wear their own direction's colour instead of a theme colour.
// petal: 0 is north (up), counting clockwise. null is the centre.
const DIRECTIONS = {
  'kaja-wisnu':             { dir: 'North',     petal: 0, frame: '#1b1a1c', ink: LIME, line: '#d9d4cb' },
  'kaja-kangin-sambu':      { dir: 'Northeast', petal: 1, frame: '#35628f', ink: LIME, line: '#d8ebfc' },
  'kangin-iswara':          { dir: 'East',      petal: 2, frame: '#fffdf8', ink: INK,  line: '#766b58' },
  'kelod-kangin-maheswara': { dir: 'Southeast', petal: 3, frame: '#ef9db4', ink: INK,  line: '#7c1f3d' },
  'kelod-brahma':           { dir: 'South',     petal: 4, frame: '#c0201f', ink: LIME, line: '#ffc9b8' },
  'kelod-kauh-rudra':       { dir: 'Southwest', petal: 5, frame: '#ee7f1a', ink: INK,  line: '#5a2200' },
  'kauh-mahadewa':          { dir: 'West',      petal: 6, frame: '#f5c91f', ink: INK,  line: '#6b4a00' },
  'kaja-kauh-sangkara':     { dir: 'Northwest', petal: 7, frame: '#28723e', ink: LIME, line: '#c4ecc0' },
  'puseh-siwa':             { dir: 'Centre',    petal: null, frame: '#fffdf8', ink: INK, line: '#1d1512' },
};
const ALL_NINE = ['#1b1a1c', '#35628f', '#ffffff', '#ef9db4', '#c0201f', '#ee7f1a', '#f5c91f', '#28723e'];

// Cards that use the night version of their theme. The list follows docs/content-direction.md.
const SHADOW = ['rangda', 'bhuta-kala', 'sad-ripu', 'kajeng-kliwon'];

const r2 = (n) => Math.round(n * 100) / 100;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// An eight petal lotus in a 24 unit box. fills: one colour per petal, or one colour for all.
function lotus(fill, { stroke = 'none', sw = 0, centre = fill, lit = null, dim = 0.28 } = {}) {
  const petal = 'M12 9.4C9.4 7 9.5 3.6 12 1C14.5 3.6 14.6 7 12 9.4Z';
  let out = '';
  for (let i = 0; i < 8; i++) {
    const f = Array.isArray(fill) ? fill[i] : fill;
    const o = lit === null || lit === i ? 1 : dim;
    out += `<path d="${petal}" transform="rotate(${i * 45} 12 12)" fill="${f}" fill-opacity="${o}" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  return out + `<circle cx="12" cy="12" r="1.9" fill="${centre}" fill-opacity="${lit === null || lit === 'centre' ? 1 : dim}" stroke="${stroke}" stroke-width="${sw}"/>`;
}

// Theme emblems, 24 unit box, one colour (c), with g as the ground showing through.
const EMBLEMS = {
  'nawa-sanga': (c) => lotus(c),
  'water': (c) => `<path d="M12 1.5C15.6 6.4 17.6 9 17.6 12A5.6 5.6 0 0 1 6.4 12C6.4 9 8.4 6.4 12 1.5Z" fill="${c}"/><path d="M2 19.4Q4.5 17 7 19.4T12 19.4T17 19.4T22 19.4M5 22.6Q7.3 20.6 9.7 22.6T14.3 22.6T19 22.6" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
  'calendar': (c) => `<path d="M16.8 3.2A9.6 9.6 0 1 0 16.8 20.8A8.2 8.2 0 1 1 16.8 3.2Z" fill="${c}"/><circle cx="16.6" cy="12" r="3.1" fill="${c}"/><circle cx="21.4" cy="6.6" r="1" fill="${c}"/><circle cx="21.4" cy="17.4" r="1" fill="${c}"/>`,
  'ceremony': (c, g) => `<path d="M12 .8C13.6 2.2 13.8 3.6 12.9 4.8H11.1C10.2 3.6 10.4 2.2 12 .8Z" fill="${c}"/><rect x="11" y="4.6" width="2" height="4.6" fill="${c}"/><rect x="9.4" y="6.2" width="5.2" height="1.3" rx=".6" fill="${c}"/><path d="M12 8.6C7.6 8.6 7.4 13 6.8 16C6.5 17.6 5.4 18.6 4 19.4H20C18.6 18.6 17.5 17.6 17.2 16C16.6 13 16.4 8.6 12 8.6Z" fill="${c}"/><path d="M7.4 15.4H16.6" stroke="${g}" stroke-width=".9"/><circle cx="12" cy="21.4" r="1.7" fill="${c}"/>`,
  'offerings': (c, g) => `<path d="M12 .8L23.2 12L12 23.2L.8 12Z" fill="${c}"/><path d="M12 4.4L19.6 12L12 19.6L4.4 12Z" fill="${g}"/><g fill="${c}"><circle cx="12" cy="8.3" r="2"/><circle cx="15.7" cy="12" r="2"/><circle cx="12" cy="15.7" r="2"/><circle cx="8.3" cy="12" r="2"/><circle cx="12" cy="12" r="1.1"/></g>`,
  'deities-and-spirits': (c, g) => `<path d="M12 .6C13.4 3.4 15.4 3.6 17.4 3.2C16.8 5.4 18.4 6.8 21 7C19.6 8.8 20 11 22 12.4C19.8 13.4 19.4 15.4 20.4 17.6C18.4 17.4 17 18.6 16.8 20.8H7.2C7 18.6 5.6 17.4 3.6 17.6C4.6 15.4 4.2 13.4 2 12.4C4 11 4.4 8.8 3 7C5.6 6.8 7.2 5.4 6.6 3.2C8.6 3.6 10.6 3.4 12 .6Z" fill="${c}"/><path d="M12 6.6C15 6.6 16.4 9 16.4 11.8C16.4 14.4 15.2 16.4 14.8 17.6H9.2C8.8 16.4 7.6 14.4 7.6 11.8C7.6 9 9 6.6 12 6.6Z" fill="${g}"/><rect x="5" y="21.6" width="14" height="1.6" fill="${c}"/>`,
  'nature': (c, g) => `<path d="M12 2.6L23 19.6H1Z" fill="${c}"/><path d="M12 2.6L15.2 7.6L13.4 9.4L12 7.8L10.4 9.6L8.8 7.6Z" fill="${g}"/><path d="M12 2.6L14.1 5.8L12 6.6L9.9 5.8Z" fill="${c}"/><path d="M2.4 22.2H21.6" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
  'arts': (c, g) => { let s = `<path d="M12 21L.9 11.4A14.6 14.6 0 0 1 23.1 11.4Z" fill="${c}"/>`; for (const a of [-32, -16, 0, 16, 32]) s += `<path d="M12 18.4V7.4" transform="rotate(${a} 12 21)" stroke="${g}" stroke-width=".9"/>`; return s + `<circle cx="12" cy="21" r="1.9" fill="${c}"/>`; },
  'philosophy': (c, g) => `<circle cx="12" cy="12" r="10" fill="none" stroke="${c}" stroke-width="1.5"/><path d="M12 2A10 10 0 0 0 12 22Z" fill="${c}"/><path d="M12 6.8A5.2 5.2 0 0 1 12 17.2Z" fill="${c}"/><path d="M12 6.8A5.2 5.2 0 0 0 12 17.2Z" fill="${g}"/>`,
  'daily-life': (c) => `<path d="M12 1.4L14 4.4C16.4 7.6 19.6 9.8 23 11H1C4.4 9.8 7.6 7.6 10 4.4Z" fill="${c}"/><path d="M4.8 12.4H6.6V18.6H4.8ZM11.1 12.4H12.9V18.6H11.1ZM17.4 12.4H19.2V18.6H17.4Z" fill="${c}"/><path d="M3 18.6H21V20.4H3ZM1.4 21.2H22.6V23H1.4Z" fill="${c}"/>`,
  'places-and-gates': (c) => { const h = 'M10.4 1.4V22.6H.8V19.8H2.4V17.4H1.8V15.8H4V13.2H3.4V11.6H5.6V9H5V7.6H7.2V5H8.6V3.2Z'; return `<path d="${h}" fill="${c}"/><path d="${h}" transform="matrix(-1 0 0 1 24 0)" fill="${c}"/>`; },
  'stories-and-heroes': (c, g) => `<path d="M12 .6C13.6 4.2 19.4 8 19.4 13.6C19.4 16.4 18.4 18 17.4 19.4H6.6C5.6 18 4.6 16.4 4.6 13.6C4.6 8 10.4 4.2 12 .6Z" fill="${c}"/><path d="M12 6V19.4M12 10.4Q9 10.4 8.4 7.9M12 10.4Q15 10.4 15.6 7.9M12 14.4Q8 14.4 7 11.4M12 14.4Q16 14.4 17 11.4" fill="none" stroke="${g}" stroke-width="1" stroke-linecap="round"/><path d="M12 19V23.6" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`,
};

const emblem = (theme, c, g) => EMBLEMS[theme](c, g);

// Stepped opening, like the corbelled doorway of a gate. o pushes the outline outward for the carved line.
function doorway(o = 0) {
  const steps = [[5, 18], [9, 18], [9, 13], [13, 13], [13, 9], [17, 9], [17, 6]];
  const left = steps.map(([x, y]) => [x - o, y - o]);
  const right = left.slice().reverse().map(([x, y]) => [70 - x, y]);
  return 'M' + [[5 - o, 82 + o], ...left, ...right, [65 + o, 82 + o]].map((p) => p.map(r2).join(' ')).join('L') + 'Z';
}

// Corner leaf, drawn after the upturned corner carvings of temple walls. Base at 0,0, rising 10 and 8 wide.
const LEAF = 'M0 0V-10.4C1.7 -10.1 2.7 -9 2.6 -7.5C3.9 -7.8 5 -7 4.9 -5.5C6.2 -5.6 7 -4.6 6.6 -3.3C8 -3.1 8.7 -1.6 7.9 0Z';
const LEAF_VEIN = 'M1.1 0V-7.6M1.1 -2.2C2 -4.6 2.4 -5 3.4 -5.1M2.8 0C3.4 -2.4 4 -3 5.2 -3.1M4.8 0C5.2 -1 5.8 -1.3 6.6 -1.3';

function look(card) {
  const d = DIRECTIONS[card.id];
  const t = THEMES[card.theme];
  if (d) return { ...t, ...d, all: d.petal === null };
  if (card.shadow ?? SHADOW.includes(card.id)) return { ...t, frame: t.night, ink: LIME, line: t.glow };
  return { ...t, all: card.theme === 'nawa-sanga' };
}

const px = (n, u) => r2(n * u) + 'px';
function text(html, { y, size, lh, font, u, off, color, x = 6, w = 58, extra = '', tag = 'div' }) {
  return `<${tag} style="position: absolute; margin: 0; left: ${px(x + off, u)}; top: ${px(y + off, u)}; width: ${px(w, u)}; font-family: ${font}; font-weight: 400; font-size: ${px(size, u)}; line-height: ${px(lh, u)}; color: ${color}; text-align: center; ${extra}">${html}</${tag}>`;
}

// card: { id, name, theme, essence, number, artist, shadow }
// opts: u = pixels per millimetre, image = url or null, focus = css object-position, bleed = true for print
function front(card, { u = 5, image = null, focus = '50% 50%', bleed = false, zoom = 1 } = {}) {
  const k = look(card);
  const off = bleed ? SIZE.bleed : 0;
  const W = SIZE.w + off * 2, H = SIZE.h + off * 2;
  const [title, ...rest] = card.name.split(': ');
  const gloss = rest.join(': ');
  // Long names step down so they always hold one line.
  const size = Math.min(6, 58 / (title.length * 0.6));
  const lotusPetals = k.all ? lotus(ALL_NINE, { stroke: INK, sw: 0.35, centre: '#fff' }) : null;
  const mark = k.petal !== undefined && k.petal !== null ? lotus(k.line, { lit: k.petal }) : lotusPetals || emblem(card.theme, k.line, k.frame);
  const box = `position: absolute; left: ${px(ART.x + off, u)}; top: ${px(ART.y + off, u)}; width: ${px(ART.w, u)}; height: ${px(ART.h, u)}`;
  const art = image
    ? `<div style="${box}; overflow: hidden"><img src="${esc(image)}" alt="Placeholder picture for ${esc(title)}" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${focus}; transform: scale(${zoom}); transform-origin: ${focus}"></div>`
    : `<div style="${box}; background: ${k.ink === INK ? '#f1ece1' : '#efe8dc'}"><svg aria-hidden="true" viewBox="0 0 66 82" style="display: block; width: 100%; height: 100%"><g transform="translate(9 15) scale(2)">${k.petal !== undefined && k.petal !== null ? lotus(k.frame, { lit: k.petal, dim: 0.16, stroke: k.frame === '#fffdf8' ? INK : 'none', sw: 0.15 }) : k.all ? lotus(ALL_NINE, { stroke: INK, sw: 0.15, centre: '#fff' }) : emblem(card.theme, k.frame, '#f1ece1')}</g></svg></div>`;
  const five = k.all ? `<g>${ALL_NINE.map((c, i) => `<rect x="${5 + i * 7.5}" y="83.2" width="7.5" height="1.5" fill="${c}"/>`).join('')}<rect x="5" y="83.2" width="60" height="1.5" fill="none" stroke="${INK}" stroke-width=".2"/></g>` : `<path d="M5 83.9H65" stroke="${k.line}" stroke-width=".9"/>`;
  const svg = `<svg aria-hidden="true" viewBox="${-off} ${-off} ${W} ${H}" style="position: absolute; inset: 0; width: 100%; height: 100%">
<path fill-rule="evenodd" fill="${k.frame}" d="M${-off} ${-off}H${70 + off}V${120 + off}H${-off}Z${doorway()}"/>
<path d="${doorway(1)}" fill="none" stroke="${k.line}" stroke-width=".28"/>
<path d="${doorway()}" fill="none" stroke="${k.line}" stroke-width=".28"/>
<g transform="translate(4.9 82.1)"><path d="${LEAF}" fill="${k.frame}" stroke="${k.line}" stroke-width=".28"/><path d="${LEAF_VEIN}" fill="none" stroke="${k.line}" stroke-width=".28" stroke-linecap="round"/></g>
<g transform="matrix(-1 0 0 1 65.1 82.1)"><path d="${LEAF}" fill="${k.frame}" stroke="${k.line}" stroke-width=".28"/><path d="${LEAF_VEIN}" fill="none" stroke="${k.line}" stroke-width=".28" stroke-linecap="round"/></g>
${five}
<g transform="translate(3.7 3.7) scale(.29)">${mark}</g>
</svg>`;
  const o = { u, off, color: k.ink };
  // Nine point type for the essence, eight and a half when it is long.
  const long = card.essence.length > 105;
  return `<div style="position: relative; flex: none; width: ${px(W, u)}; height: ${px(H, u)}; overflow: hidden; background: ${k.frame}; border-radius: ${bleed ? 0 : px(SIZE.radius, u)}">
${art}
${svg}
${text(esc(card.number ?? ''), { ...o, y: 4.6, x: 59.7, w: 7, size: 3.9, lh: 5, font: FONT.name, color: k.line })}
${text(esc(title), { ...o, y: 87, size, lh: 7, font: FONT.name, extra: 'white-space: nowrap;' })}
${gloss ? text(esc(gloss), { ...o, y: 94, size: 3.5, lh: 4.2, font: FONT.text, extra: 'font-style: italic;', color: k.ink }) : ''}
${text(esc(card.essence), { ...o, y: gloss ? 99.4 : 96, size: long ? 3 : 3.2, lh: long ? 3.6 : 3.9, font: FONT.text, x: 7, w: 56, extra: 'text-wrap: balance;' })}
${text('Painted by ' + esc(card.artist || '[artist name]'), { ...o, y: 114, size: 2.3, lh: 2.8, font: FONT.text })}
</div>`;
}

// One half of a split gate: sheer inner face at x = 0, stepped outer face growing to the right. Base at y = 0.
function halfGate(body, line, light) {
  const tiers = [[27, 10], [22.5, 9], [18.2, 8], [14.2, 7], [10.6, 6], [7.4, 5], [4.6, 3.6]];
  let y = 0, s = '';
  for (const [w, h] of tiers) {
    const top = y - h;
    s += `<rect x="0" y="${r2(top)}" width="${w}" height="${h}" fill="${body}"/>`;
    s += `<rect x="0" y="${r2(top + 1.5)}" width="${r2(w + 0.7)}" height=".8" fill="${body}"/><rect x="0" y="${r2(top)}" width="${r2(w + 1.5)}" height="1.5" fill="${body}"/>`;
    s += `<path d="M0 ${r2(top + 1.5)}H${r2(w + 1.5)}M0 ${r2(top + 0.75)}H${r2(w + 1.5)}" stroke="${line}" stroke-width=".2"/>`;
    const k = h / 10 * 0.42 + 0.1;
    s += `<g transform="translate(${r2(w + 1.6)} ${r2(top + 0.05)}) scale(${r2(-k)} ${r2(k)})"><path d="${LEAF}" fill="${body}" stroke="${line}" stroke-width="${r2(0.2 / k)}"/></g>`;
    if (h > 5) {
      const ph = h - 4.4, pw = w - 3.4;
      s += `<rect x="1.7" y="${r2(top + 3.1)}" width="${r2(pw)}" height="${r2(ph)}" fill="none" stroke="${line}" stroke-width=".2"/>`;
      const n = Math.max(1, Math.round(pw / (ph * 1.35))), step = pw / n;
      // Leave out the flowers the centre lotus would cut through.
      for (let i = 0; i < n; i++) if (Math.hypot(5.9 + step * (i + 0.5), top + 3.1 + ph / 2) > 18.5) s += `<g transform="translate(${r2(1.7 + step * (i + 0.5) - ph * 0.42)} ${r2(top + 3.1 + ph * 0.08)}) scale(${r2(ph * 0.84 / 24)})">${lotus(line)}</g>`;
    }
    y = top;
  }
  s += `<path d="M0 ${r2(y)}C.2 ${r2(y - 3)} 1.2 ${r2(y - 4)} .5 ${r2(y - 7)}C2.6 ${r2(y - 5)} 3.4 ${r2(y - 2.6)} 3 ${r2(y)}Z" fill="${body}" stroke="${line}" stroke-width=".2"/>`;
  return s + `<path d="M.1 0V${r2(y)}" stroke="${light}" stroke-width=".5"/>`;
}

// The back reads the same either way up: a gate and its reflection, the seen and the unseen.
function back({ u = 5, bleed = false } = {}) {
  const off = bleed ? SIZE.bleed : 0;
  const W = SIZE.w + off * 2, H = SIZE.h + off * 2;
  const sky = '#c5301d', stone = '#2b0f16', gold = '#f0b94a', light = '#ffe2a0';
  let rays = '';
  for (let i = 0; i < 64; i++) {
    const a = (i + 0.5) / 64 * Math.PI * 2;
    rays += `M${r2(35 + Math.cos(a) * 17)} ${r2(60 + Math.sin(a) * 17)}L${r2(35 + Math.cos(a) * 80)} ${r2(60 + Math.sin(a) * 80)}`;
  }
  const g = halfGate(stone, gold, light);
  const half = `<g transform="translate(39.2 60)">${g}</g><g transform="matrix(-1 0 0 1 30.8 60)">${g}</g>`;
  const petal = (r, w, a) => `<path d="M0 0C${-w} ${-r * 0.45} ${-w * 0.8} ${-r * 0.8} 0 ${-r}C${w * 0.8} ${-r * 0.8} ${w} ${-r * 0.45} 0 0Z" transform="rotate(${a})"/>`;
  const ring = (r, w, n, shift) => Array.from({ length: n }, (_, i) => petal(r, w, (i + shift) * 360 / n)).join('');
  return `<div style="position: relative; flex: none; width: ${px(W, u)}; height: ${px(H, u)}; overflow: hidden; background: ${sky}; border-radius: ${bleed ? 0 : px(SIZE.radius, u)}">
<svg role="img" aria-label="Card back: a split gate and its reflection, with an eight petal lotus between them" viewBox="${-off} ${-off} ${W} ${H}" style="position: absolute; inset: 0; width: 100%; height: 100%">
<path d="${rays}" stroke="${gold}" stroke-width=".22" stroke-opacity=".75"/>
${half}<g transform="rotate(180 35 60)">${half}</g>
<g transform="translate(35 60)"><circle r="15.6" fill="${sky}"/><circle r="15.6" fill="none" stroke="${gold}" stroke-width=".35"/><circle r="14.8" fill="none" stroke="${gold}" stroke-width=".18"/>
<g fill="${gold}" fill-opacity=".45" stroke="${gold}" stroke-width=".2">${ring(13.8, 4.6, 8, 0.5)}</g>
<g fill="${light}" stroke="${stone}" stroke-width=".3">${ring(12.2, 4.4, 8, 0)}</g>
<g fill="none" stroke="${stone}" stroke-width=".18">${ring(8.8, 2.4, 8, 0)}</g>
<circle r="3" fill="${gold}" stroke="${stone}" stroke-width=".3"/><circle r="1.1" fill="${stone}"/></g>
</svg></div>`;
}

module.exports = { SIZE, WINDOW, ART, FONT, THEMES, DIRECTIONS, ALL_NINE, SHADOW, INK, LIME, front, back, emblem, lotus, look };
